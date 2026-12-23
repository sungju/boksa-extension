'use strict';
const running = new Set();
const t = (key, subs) => chrome.i18n.getMessage(key, subs);
// A frozen or discarded tab can leave executeScript pending forever, which would
// otherwise keep the tab id in `running` and silently ignore every later press.
const TIMEOUT = 15000;
async function badge(tabId, text, color, title) {
  await Promise.all([
    chrome.action.setBadgeBackgroundColor({tabId, color}).catch(() => {}),
    chrome.action.setBadgeText({tabId, text}).catch(() => {}),
    chrome.action.setTitle({tabId, title}).catch(() => {})
  ]);
}
async function copy(tab) {
  if (!tab?.id) return;
  const tabId = tab.id;
  if (running.has(tabId)) {
    await badge(tabId, '…', '#6b7280', t('badgeBusyTitle'));
    return;
  }
  running.add(tabId);
  // Clear first so a stale badge is never mistaken for this run's result.
  await badge(tabId, '', '#6b7280', t('actionTitle'));
  try {
    // Once the timeout has been reported, a late step must not go on to write
    // the clipboard behind the error badge.
    let timedOut = false;
    const results = await Promise.race([
      (async () => {
        // Handed over in the isolated world copy.js runs in, which the page
        // cannot see or tamper with. A storage failure just means defaults.
        const options = await chrome.storage.sync.get(null).catch(() => ({}));
        if (timedOut) return [];
        await chrome.scripting.executeScript({target: {tabId}, func: saved => { globalThis.boksaOptions = saved; }, args: [options]});
        if (timedOut) return [];
        // color.js defines the shared colour helpers copy.js reads.
        return chrome.scripting.executeScript({target: {tabId}, files: ['color.js', 'copy.js']});
      })(),
      new Promise((_, reject) => setTimeout(() => { timedOut = true; reject(new Error(t('errTimeout'))); }, TIMEOUT))
    ]);
    const result = results[0]?.result;
    if (!result?.ok) throw new Error(result?.error || t('errUnknown'));
    // Every call is guarded: the clipboard already holds the copy, so a closed
    // tab rejecting a badge update must not be reported as a failed copy.
    await badge(tabId, 'OK', '#18794e', t('badgeDoneTitle'));
    // Best effort: an evicted service worker may leave the badge in place.
    setTimeout(() => chrome.action.setBadgeText({tabId, text: ''}).catch(() => {}), 4000);
  } catch (error) {
    await badge(tabId, '!', '#b42318', t('badgeFailTitle', [error.message]));
  } finally { running.delete(tabId); }
}
chrome.action.onClicked.addListener(copy);
chrome.commands.onCommand.addListener(async (command, tab) => {
  if (!['copy-rich', 'copy-rich-alternative'].includes(command)) return;
  tab ||= (await chrome.tabs.query({active: true, currentWindow: true}))[0];
  await copy(tab);
});

// Must match the defaults in copy.js, which are what an empty storage means.
const defaults = {target: 'portal', backgrounds: 'all', textBackgrounds: 'keep', softLighten: 92, softSaturation: 35,
  codeBlocks: 'standard', highlight: true, fonts: 'page'};
// The copy options as submenus of the toolbar button's right-click menu, worded
// as on the options page. The sliders have no menu form and stay on that page.
// Chrome shows at most six items at the top level of this menu.
const menu = [
  {key: 'target', title: 'optTarget', choices: {generic: 'optTargetGeneric', salesforce: 'optTargetSalesforce', portal: 'optTargetPortal'}},
  {key: 'backgrounds', title: 'optBackgrounds', choices: {all: 'optBgAll', code: 'optBgCode', none: 'optBgNone'}},
  {key: 'textBackgrounds', title: 'optTextBg', choices: {keep: 'optTextBgKeep', soft: 'optTextBgSoft', none: 'optTextBgNone'}},
  {key: 'codeBlocks', title: 'optCode', choices: {standard: 'optCodeStandard', robust: 'optCodeRobust'}, toggles: {highlight: 'optHighlight'}},
  {key: 'fonts', title: 'optFonts', choices: {page: 'optFontsPage', editor: 'optFontsEditor'}}
];
// Callbacks, since these calls return promises only from Chrome 123. Reading
// lastError keeps an item that is not there yet from being logged as an error.
const menuCall = (method, ...args) => new Promise(resolve =>
  chrome.contextMenus[method](...args, () => { void chrome.runtime.lastError; resolve(); }));
// A stored value copy.js would not accept shows as the default it falls back to.
async function current() {
  const saved = await chrome.storage.sync.get(defaults).catch(() => defaults);
  const options = {...defaults};
  for (const {key, choices, toggles = {}} of menu) {
    if (Object.hasOwn(choices, saved[key])) options[key] = saved[key];
    for (const name of Object.keys(toggles)) if (typeof saved[name] === 'boolean') options[name] = saved[name];
  }
  return options;
}
async function buildMenu() {
  const options = await current();
  await menuCall('removeAll');
  const add = item => menuCall('create', {contexts: ['action'], ...item});
  for (const {key, title, choices, toggles} of menu) {
    await add({id: key, title: t(title)});
    for (const [value, label] of Object.entries(choices)) {
      await add({id: `${key}:${value}`, parentId: key, type: 'radio', title: t(label), checked: options[key] === value});
    }
    if (!toggles) continue;
    await add({id: `${key}-line`, parentId: key, type: 'separator'});
    for (const [name, label] of Object.entries(toggles)) {
      await add({id: name, parentId: key, type: 'checkbox', title: t(label), checked: options[name]});
    }
  }
}
async function checkMenu() {
  const options = await current();
  for (const {key, toggles = {}} of menu) {
    await menuCall('update', `${key}:${options[key]}`, {checked: true});
    for (const name of Object.keys(toggles)) await menuCall('update', name, {checked: options[name]});
  }
}
// One at a time: two overlapping rebuilds would create every item twice.
let menuWork = Promise.resolve();
const queueMenu = work => { menuWork = menuWork.then(work).catch(() => {}); return menuWork; };

// Firefox for Android has no context menus; copying must still work there.
if (chrome.contextMenus) {
  chrome.runtime.onInstalled.addListener(() => queueMenu(buildMenu));
  // Also at startup, as the browser's language or the synced options may have
  // changed while it was closed.
  chrome.runtime.onStartup.addListener(() => queueMenu(buildMenu));
  // Keeps the ticks in step with the options page and other synced devices.
  chrome.storage.onChanged.addListener((changes, area) => { if (area === 'sync') queueMenu(checkMenu); });
  chrome.contextMenus.onClicked.addListener(async info => {
    const [key, value] = String(info.menuItemId).split(':');
    try { await chrome.storage.sync.set({[key]: value ?? info.checked}); }
    // The browser has already moved the tick, so put it back if nothing was saved.
    catch { await queueMenu(checkMenu); }
  });
}
