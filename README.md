# Boksa

A Manifest V3 extension for Chrome and Firefox that copies a selection of rendered Markdown as **rich HTML carrying the page's computed styles**. It needs no server or Tampermonkey, and Chrome needs no build step.

## Install

Boksa runs in Chrome and Firefox from the same source.

| | Chrome | Firefox |
|---|---|---|
| Version | 109 or later | 140 or later |
| From a store | the Chrome Web Store (search for "Boksa") | [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/boksa-markdown-rich-copy/) |
| Signed download | none needed | a signed `.xpi` from [GitHub Releases](https://github.com/sungju/boksa-extension/releases/latest) (see [Install the signed download](#install-the-signed-download-in-firefox)) |
| From source | load the folder as it is; nothing to build | build the Firefox package with one command, then load it |
| A source install survives a browser restart | yes | no, unless the package is signed (see [Keeping it installed](#keeping-it-installed-in-firefox)) |
| Guide | [Install in Chrome](#install-in-chrome) | [Install in Firefox](#install-in-firefox) |

A store install updates itself and needs none of the steps below. The steps are for installing from source.
Do not run a store copy and a source copy side by side: they are separate extensions with separate settings, and
they compete for the same shortcut. Then see [Check that it works](#check-that-it-works) and
[Updating](#updating).

### Get the source

```sh
git clone https://github.com/sungju/boksa-extension.git
```

Without Git, choose **Code → Download ZIP** on [GitHub](https://github.com/sungju/boksa-extension) and unzip it.
If you were given a `boksa-<version>.zip`, unzip that instead. Keep the folder where it is: the browser runs
Boksa from it (Chrome) or you build from it (Firefox).

The folder that directly contains `manifest.json` is the **source folder**. It is `boksa-extension` from Git,
`boksa-extension-main` from GitHub's ZIP, and `boksa` from a `boksa-<version>.zip`.

### Install in Chrome

1. Enter `chrome://extensions` in Chrome's address bar.
2. Turn on **Developer mode** in the top right. The **Load unpacked** button appears only after this.
3. Click **Load unpacked**.
4. Choose the source folder, not the ZIP or a parent folder. Choosing the wrong one gives a "Manifest file is
   missing" error.
5. The **Boksa** card appears. Make sure its switch is on.
6. To copy from local `file:///` Markdown files, click **Details** on the card and turn on **Allow access to
   file URLs**. Chrome keeps that off until you turn it on. If your Markdown viewer is itself an extension, it
   may need the same setting. Reload any Markdown files that are already open.
7. Open the puzzle-piece (Extensions) menu and pin **Boksa**, to copy with a button as well as the shortcut.

### Install the signed download in Firefox

Mozilla has signed this file, so release Firefox keeps it installed across restarts. Nothing needs to be built.

1. Open [the latest release](https://github.com/sungju/boksa-extension/releases/latest) and download
   `boksa-firefox-<version>.xpi` under **Assets**. Firefox saves it to your Downloads folder instead of
   installing it, because GitHub serves it as a plain download.
2. Open `about:addons`, click the gear menu, choose **Install Add-on From File…** and pick the `.xpi`. (Dragging
   the file onto a Firefox window does the same.)
3. Click **Add** when Firefox asks, then follow [step 4](#4-allow-local-files) and [step 5](#5-pin-it) below.

If you loaded Boksa as a temporary add-on before, remove that one in `about:debugging` first: both have the same
ID. A newer signed download installs over the old one the same way, and your options are kept.

### Install in Firefox

Firefox does not load a source folder the way Chrome does. It loads a **Firefox package**, which differs from the
Chrome files only in `manifest.json`.

#### 1. Build the Firefox package
You need [Node.js](https://nodejs.org) (any current version; check with `node --version`) and the `zip`
command, which macOS and Linux include. Nothing else is installed. In the source folder, run:

```sh
npm run package:firefox
```

It prints `built boksa-firefox-<version>.zip (unpacked copy in dist/firefox)`. You can load either the ZIP or
`dist/firefox/manifest.json`. If someone gave you a `boksa-firefox-<version>.zip`, skip this step.

#### 2. Open the debugging page
Type `about:debugging#/runtime/this-firefox` in the address bar and press Return. (Or open `about:debugging` and
click **This Firefox** on the left.)

#### 3. Load the package
1. Under **Temporary Extensions**, click **Load Temporary Add-on…**.
2. Choose the ZIP, or `manifest.json` inside `dist/firefox/`. Do not choose the `manifest.json` in the source
   folder: its background script is set up the Chrome way, which Firefox does not run.
3. A **Boksa** entry appears under Temporary Extensions, with **Reload** and **Remove** buttons. Its Extension ID
   is `boksa@sungju.github.io`.

#### 4. Allow local files
To copy from local `file:///` Markdown files, open `about:addons`, click **Boksa**, then the **Permissions** tab,
and allow access to local files if Firefox lists it. Firefox decides for itself whether to show a local `.md`
file or offer to download it. Reload any Markdown files that are already open.

#### 5. Pin it
Click the puzzle-piece (Extensions) button on the toolbar, then the gear next to **Boksa** → **Pin to Toolbar**.
The shortcut works without pinning.

#### A temporary add-on goes away when Firefox quits
Firefox removes a temporary add-on when it quits, and with it, most likely, your copy options. After each
restart, repeat steps 2 and 3 and set the options again.

#### Keeping it installed in Firefox
Release Firefox installs an add-on permanently only if Mozilla has signed it:

- **From [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/boksa-markdown-rich-copy/)**: install it there and it updates itself.
- **A signed `.xpi`:** download it from [GitHub Releases](https://github.com/sungju/boksa-extension/releases/latest)
  and install it as in [Install the signed download](#install-the-signed-download-in-firefox).
- **Firefox Developer Edition or Nightly** (and, by Mozilla's older notes, ESR) can install an unsigned
  package: in `about:config` set `xpinstall.signatures.required` to `false`, then use **Install Add-on From
  File…** with the ZIP. This turns off signature checks for every add-on in that browser, and company policy may
  lock the setting. Decide whether that is acceptable before doing it.

### Check that it works

1. Open any rendered Markdown page, for example this repository on GitHub.
2. Select a few lines, or nothing to copy the whole page.
3. Press **Control+Shift+9** (on macOS the real Control key, not Command), or click the Boksa button.
4. A green "Copied with styles" message appears, and the button shows `OK` for a few seconds.
5. Paste into a rich-text editor with ⌘V / Ctrl+V. The colours, fonts and code highlighting come along.

If the button shows `!`, hover over it to read the error. If nothing happens on a `file:///` page, check the
file access setting (Chrome step 6, Firefox step 4). If the key does nothing, another app or extension may own
it: see [Shortcut conflicts and changes](#shortcut-conflicts-and-changes).

### Updating

- **Store installs** update themselves.
- **Chrome from source:** run `git pull` in the source folder (or unzip the new ZIP over it), then press Boksa's
  reload button (↻) at `chrome://extensions`. Your options are kept.
- **Firefox from source:** run `git pull` and `npm run package:firefox` again. If Boksa is still loaded, press
  **Reload** on its entry in `about:debugging`; otherwise load it as in step 3. A signed `.xpi` is updated by
  installing the new one from file.

A shortcut you set yourself stays set after an update, and an extension cannot overwrite it. If Control+Shift+9
stops working after an update, set it again (see
[Shortcut conflicts and changes](#shortcut-conflicts-and-changes)).

## Usage

1. Render the Markdown in a Markdown viewer or similar. Select the **rendered text**, not the source editor. With nothing selected, the whole page is copied and the cursor stays where it was.
2. Press **⌃⇧9 (Control+Shift+9)**.
3. Look for the green "Copied with styles" message or `OK` on the extension button.
4. Paste into your web editor with **⌘V**. Do not use paste without formatting (⌘⇧V).

By default the copy is shaped for Salesforce comments that are also shown in the Customer Portal. For other editors, email and documents, set **Paste target** to **Any editor** in the [options](#copy-options).

**Clicking the extension button** does the same as the shortcut. If the button shows `!`, hover over it to read the error. A failed copy never shows the success mark. Each copy replaces what was on the system clipboard.

The `OK` mark disappears after a few seconds, and each run clears the previous mark first, so that an earlier result is not mistaken for the current one. `…` is shown while a copy is in progress.

### Shortcut conflicts and changes

The default key is **⌃⇧9 (Control+Shift+9)** and the alternate is **⌃⇧8 (Control+Shift+8)**. On macOS press **Control (⌃), not Command (⌘)**. Use the number row at the top of the keyboard. The real Control key was chosen on macOS because it is less likely to conflict than the earlier ⌘⇧C. Freedom from conflicts cannot be guaranteed in every environment.

At `chrome://extensions/shortcuts`, find **Boksa → Copy the selection as rich HTML**, click its key field and press **Control+Shift+9** yourself. If a scope choice is shown, set it to **In Chrome**. The alternate shortcut can be set to Control+Shift+8. Both commands do the same thing. Windows and Linux also use Ctrl+Shift+9 and Ctrl+Shift+8.

In Firefox, open `about:addons`, choose **Manage Extension Shortcuts** from the gear menu, and set the key for **Boksa** the same way. **Change keyboard shortcuts** in Boksa's options opens the right page in either browser.

## Copy options

Clicking the Boksa toolbar button copies. Right-clicking it opens a menu with the choices below, ticked as they are now set: pick one and it applies from the next copy.

The settings page has the same choices with an explanation of each, plus the two **Soften** sliders. To open it, right-click the toolbar button and choose **Options** (in Firefox, **Manage Extension**, then the **Options** tab), or open **Extension options** from the Details page at `chrome://extensions`. Changes are saved at once and apply from the next copy. The defaults are Salesforce + Customer Portal, Keep all, Keep, Standard, highlighting on and Page fonts. Until 1.6.4 the default paste target was Any editor; a target you chose yourself is kept.

| Option | Choices | Description |
|---|---|---|
| Paste target | Any editor / Salesforce / Salesforce + Customer Portal | Shapes the copy for where it is going. See [Salesforce](#paste-target-salesforce) and [Salesforce + Customer Portal](#paste-target-salesforce--customer-portal) below. |
| Backgrounds | Keep all / Code only / None | "Code only" keeps the backgrounds of code blocks, inline code and `<mark>`. When a background is removed, light text with a contrast below 2:1 on white also loses its colour and takes the editor's. |
| Behind text | Keep / Soften / Remove | Applies to backgrounds painted behind text, such as inline code, `<mark>` and inline elements with a background colour. "Soften" moves bright colours toward white and lowers their saturation. Two sliders on the settings page set how far (lighten toward white, 92% by default; keep saturation, 35% by default), and the sample changes as you move them. The colour maths is in `color.js`, shared by the settings preview and the actual copy. Dark backgrounds keep their lightness so that light text on them stays readable. "Remove" drops the background, along with light text colours that would be hard to read on white. Code block backgrounds follow the Backgrounds setting. |
| Code blocks | Standard / Editor-safe | "Editor-safe" turns `<pre>` into a one-cell table, with line breaks fixed as `<br>` and indentation, repeated spaces and tabs fixed as non-breaking spaces. This stops code from running together on one line in editors that ignore `white-space: pre`, such as Google Docs and Gmail. Code inside a list item becomes shaded monospaced inline text, line by line, instead of a table, and the item's paragraphs are unwrapped. Editors that cannot hold a block inside a list item would otherwise move the code out of the list, after the next paragraph. |
| Keep syntax highlighting | On / Off | Off removes the colour, weight and italics of tokens in a code block, which is then copied in the block's single text colour. |
| Fonts | Page fonts / Editor font | "Editor font" leaves out the `font-family` of body text and sets a monospaced font on code elements. |

The plain-text clipboard format is always the original text of the selection, whatever the options. Text that the page marks as not selectable (`user-select: none`), such as line numbers, an outline, the label of a code block or the `#` beside a heading, is left out of both formats and for every paste target, along with the images, rules and checkboxes among it. The box of a task stays, and so does the place of a table cell; a whole column of such cells (line numbers) is left out. If nothing else is selected, all of it is copied.

### Paste target: Salesforce

Copies in a shape made for Salesforce Lightning rich-text fields (based on Quill 1.x), following the results of pasting into the real field. The Backgrounds and Behind text settings do not apply in this mode.

**Code**

- Code blocks are written in the Salesforce editor's Code Block format, `<pre class="ql-syntax">`. Their content is plain text, so syntax highlighting is not kept.
- Containers a viewer puts around a code block (language label, copy button) are unwrapped, and the spacing above and below them moves to the code block. Code is recognised wherever it sits, in a list item or in body text.
- Inline code carries `courier`, the only monospaced face in the Salesforce font menu, at the editor's default 13px, so it stays monospaced even if the `<code>` tag is dropped. Inline code in the same colour as the body text becomes blue, `rgb(79, 110, 206)`.

**Lists**

- A simple list with no nesting and no code stays a real list.
- A list that holds a code block (even a single line), has nested lists, or does not start at 1 (for example one resumed after an unindented code block) becomes paragraphs with the numbers and bullets typed out, with code blocks beneath their item. In Salesforce a line break inside an item becomes a new numbered item, a list interrupted by a code block restarts at 1, and the saved view does not indent nested lists properly.
- An unindented code block directly after a list is treated as part of the last item.
- Sub-steps, continuation paragraphs and code blocks are indented with Quill's `ql-indent-N` classes (39px per level in the Salesforce saved view, 3em in the Customer Portal), so the indentation holds when lines wrap.
- Quill restarts numbering at 1 when a different kind of sub-list sits between numbered items. This limit remains.

**Colours and borders**

- On saving, Salesforce darkens every colour (background, text and border colour properties) to at least 4.5:1 against white, keeping hue and saturation. Colours inside shorthand properties such as `border-top: …` are the exception. Faint backgrounds would turn into strong blues and greys, so all backgrounds are left out.
- Text colours are darkened in advance in the same way (4.7:1), and borders are written as shorthand properties, which are not converted.
- Salesforce strips `border-radius` from cells, `<code>` and tables, so rounded corners are not possible.

**Tables and paragraphs**

- A data table takes over the outer border drawn on the container around it. Without one, it gets a border in the colour of its inner lines, in place of Salesforce's black default.
- On-screen column widths are written as percentages on the first row so that columns are not made equal. Each column keeps enough room for its longest word on one line in a 720px table, taken from the wider columns. Tables are full width, as on screen, and words are not broken inside cells. Header and stripe backgrounds are left out because Salesforce darkens them.
- In a typed-out list, a table in an item stands on its own below the item's text. Horizontal rules become tables, which Salesforce stores verbatim. When two tables follow each other (for example a table and then a rule), an empty line goes between them, because Salesforce would move the second to the end of the comment. The same goes for two quotes or two code blocks, which Salesforce would join into one.
- A paragraph with line breaks (`<br>`), such as a signature, goes into a borderless one-cell table. Salesforce would otherwise make each line a new paragraph and spread the lines apart.
- Quotes stay quotes, which Salesforce draws with a grey bar and box. See [Richer elements](#richer-elements-in-both-salesforce-targets) below.
- The header row of a data table has a heavier line under it, in place of its shading.
- Text outside any paragraph gets a paragraph of its own, because Salesforce would merge it into the next block, such as a heading.
- **Blank lines:** both the Salesforce saved comment (since December 2026) and the Customer Portal show paragraphs with no space between them, so an empty paragraph goes between blocks. A heading under text or code needs one too: Salesforce never puts space above a heading, and the portal leaves none above the first heading of each level in a comment. Boksa adds it above an h1; Salesforce's editor adds one itself above an h2 to h6 that follows text or code, so Boksa leaves those alone. The exceptions are typed-out list lines, the line under a heading, and the line after a list or quote, which have space below them on both sides. A table has space below it only in the portal, so in the Salesforce target the line after a table gets an empty paragraph too.

### Richer elements in both Salesforce targets

These use only tags that the Salesforce editor keeps and the Customer Portal allows.

| In the page | In the paste |
|---|---|
| Quote (`>`) | A quote box (`p.ql-quote-block` paragraphs inside a `<blockquote>`). Lists in it are typed out, headings become bold lines, and line breaks become lines of their own. A code block, a table, or a list holding one stands between two parts of the quote, because neither side can hold it inside. A quote inside a quote joins the outer one. In a list item or table cell a quote becomes ordinary lines. |
| Callout: GitHub alerts, Obsidian, MkDocs, Docusaurus, VitePress, MarkdownLens, or a plain quote starting with `[!NOTE]` and the like | A quote box whose title, if it has one, is bold and led by ℹ️ (note, info), ⭐ (tip), ✅ (success), ❗ (important), ❓ (question), ⚠️ (warning) or ⛔ (caution, danger). The title is coloured in Salesforce; the portal removes colours. |
| Task list | ✅ and ⬜ in place of the boxes, in a real list unless the list is nested or holds code (see Lists above), where the box also takes the place of the bullet |
| Definition list | Bold terms with the definitions indented below |
| `<sup>`, `<sub>` | Unicode raised and lowered characters (x², H₂O) when every character has one; otherwise plain text |
| `<ins>`, underline set by a style | `<u>` |
| `<mark>` | Bold, because no background survives |
| `<kbd>`, `<samp>` | `<code>` |
| `<summary>`, `<figcaption>` | Bold; an italic line |
| Formula drawn by KaTeX | Its TeX source, as inline code or a code block, the whole of it even if part was selected. A display formula inside a paragraph stands between two parts of it. A formula whose source is not on the page is copied as text |
| Mermaid diagram in MarkdownLens | Its source, as a code block |
| Image | A link to the image, named by its description or file name. The Salesforce editor drops every image and splits the paragraph it was in. Only the description is kept for an address others cannot open or should not be given (`data:`, `file:`, this machine or its own network, a password, key or signature in the address), and for an icon of 32 pixels or less. Inside a link the description, or failing any text left in it the file name, becomes the text of that link |
| Link to a place in the same page (`#steps`) | Its text. A full `https://` address stays a link. Footnote numbers stay; the arrows back from a footnote are left out |

### Paste target: Salesforce + Customer Portal

For Salesforce comments that are also shown in the Red Hat Customer Portal. The portal shows any tag outside its allowlist as raw HTML text and removes every style attribute (confirmed in the portal's code, November 2026). The allowlist is p, br, strong, em, u, s, lists, a, img, headings, span, pre, code, blockquote, sub, sup, div, b, i, hr and table elements. Everything not listed here works as in the Salesforce target.

- **Data tables** stay real `<table>` elements. The Salesforce editor keeps them as they are (`ql-table-blob`) with the borders Boksa wrote; the portal draws its own borders and a grey header. An empty line goes between two tables in a row. Column alignment is also written as Quill's `ql-align-right` and `ql-align-center` classes and an `align` attribute, because the portal removes the style.
- **One-cell tables made by Boksa** become paragraphs, because the portal draws a border on every cell. A horizontal rule becomes a line of `─` characters.
- **Inline code** stays `<code>`. The Salesforce editor now keeps it, and the portal shows it in Consolas on grey.
- **Code blocks** use Salesforce's Code Block format (`<pre class="ql-syntax">`). URLs inside them become links on both sides.
- **Strikethrough** is drawn by adding U+0336 (combining long stroke overlay) to each character instead of using a tag. The Salesforce editor turns every strikethrough into `<strike>`, which the portal shows as text.
- **Paragraphs with line breaks** become ordinary paragraphs.
- **Headings** move up as far as one level, staying apart where they can: a document with `#`, `##` and `###` keeps h1, h2 and h3. Deeper levels become h3, in italics where two levels share it. All are bold. The portal shows body text at 17.92px, h3 at 18px and h4 at 16px, so `####` headings would be smaller than the body text.

## Local .md file support

Boksa is set up to run, once file URL access is allowed, on pages whose address is **`file:///…/document.md`** and which a Markdown viewer renders as ordinary DOM. How it works with a particular Markdown viewer product or version has to be checked in your own installation.

Viewers that change the address to **`chrome-extension://another-extension-id/…`** are not supported, because Chrome blocks other extensions from running scripts there. Turning on file access does not lift this limit. In that case, use the viewer's HTML export and open the saved file in an ordinary `file:///…html` tab, or use a preview that renders Markdown as a normal web page.

Protected pages, such as `chrome://` pages and the Chrome Web Store, cannot be used either. The current version works on selections in the top-level document; selections inside iframes or Shadow DOM are not supported.

## What is preserved, and how

- The HTML structure of headings, bold and italic, links, ordered and unordered lists, tables, quotes, inline code, and pre/code with syntax highlighting
- Text colour, background, font, size, weight, line height, letter and word spacing, alignment, margin, padding, border, radius, list style and table borders and spacing, taken from each source element's `getComputedStyle()`
- `white-space` and tab-size of code, and the selected tabs and line breaks
- A partial selection copies only the selected text, with the heading, list, table, pre and quote ancestors it needs
- Start number, reversed order and explicit item numbers when part of an ordered list is selected
- Empty table cells and list items are kept, so columns and numbers do not shift
- The state of GFM task lists (`- [x]`), as `☑` and `☐` characters
- Horizontal rules (`---`, `<hr>`) are copied as an empty one-cell table with a top border, so that editors without `<hr>` support, such as Salesforce Lightning, do not drop the line. Thickness, colour and spacing follow the source page
- Solid backgrounds of ancestors, on wrapping elements. The default canvas is decided from the page's `color-scheme` and body text colour: white for a light page, a dark colour for a dark page
- Translucent colours and newer CSS colour formats (`rgba()`, the `color(srgb …)` that `color-mix()` produces, `oklch()` and so on) are written as the opaque `rgb()` colour that is actually seen. Salesforce drops transparency on saving, which would turn a 10% blue background into strong blue and make the text unreadable
- Line breaks in the source text are collapsed to spaces as a browser shows them, except in code. Salesforce treats them as real line breaks and merges the paragraph into the next heading
- Weight and slant styles on `<strong>` and `<em>` themselves (600, for example) are removed, because an editor may read them as "not bold" and ignore the tag
- Bold and italic set only by a style (such as `font-weight: 600`) become `<strong>` and `<em>`, because editors such as Salesforce's do not treat weights below 700 as bold
- Allowed links are made absolute
- `data:image/...` images are included as they are, with their displayed size kept in width and height attributes

Positioning (`position`, top, left and so on), width, height, min and max sizes, display, flex and grid, overflow, transform and z-index are not copied, so this is not a tool for reproducing a page's column layout or fixed widths. Tables are expressed as HTML table structure.

Source class, id and style attributes are not cloned; only allowlisted CSS is written. Scripts, event handlers, unsafe links and form controls are left out of the HTML. The selection itself is not changed.

Inline styles are written only where an inherited property differs from its parent, or a non-inherited property differs from the browser default. The resulting HTML is about 5 times smaller for a highlighted code block and about 8 times smaller for a large table, which helps with paste targets that truncate large HTML. What you see is the same.

Text that cannot be seen on screen (a `font-size` near 0, fully transparent text, or `opacity: 0`) is not copied. Unlike an ordinary copy, this extension carries styles along, so hidden text would otherwise travel with the paste and stay hidden there. The content of a closed `<details>` (only its summary is copied) and of `content-visibility: hidden` elements is left out as well, in every paste target.

One copy writes `text/html` and `text/plain` to the clipboard together. The plain text is the browser's `Selection.toString()` result, not HTML source or the original Markdown. To work on both file and HTTP pages, Boksa first uses a temporary copy event with `execCommand('copy')`, and tries `navigator.clipboard.write()` with `ClipboardItem` if that fails. The former is a deprecated API and may need changes as Chrome changes.

## Limitations

- If a web editor sanitises or removes pasted inline styles, or replaces them with its own, colours, backgrounds and spacing can differ. The extension cannot force its way around this.
- Line breaks and sizes depend on the editor's handling of tables and lists, the fonts available and the page width. Pixel-for-pixel identity is not guaranteed.
- CSS pseudo-elements `::before` and `::after`, custom counters, background images and gradients, canvas and video are not reproduced. List numbers and bullets are expressed as ordinary HTML lists.
- Inline SVG and MathML are left out, except where a Salesforce target can copy the source instead (see [Richer elements](#richer-elements-in-both-salesforce-targets)). There is no safe HTML structure for them, and leaving them in would mix the raw text of `<script>` and `<style>` inside an SVG into the result. Inline SVG diagrams, such as those drawn by Mermaid, are otherwise not in the paste. They copy normally if the viewer renders them as `<img>`.
- For Any editor, images keep only `http`/`https` and `data:image/...` URLs. Image files are not embedded separately in the clipboard, so images that need authentication or cannot be reached from outside may not appear where you paste.
- Local `file:` paths are left out of both links and images. They would not open in a remote editor anyway, and would leave a local path containing your user name in the document. A `file:` image pastes as its alt text and a `file:` link as plain text.
- Copying part of a table removes the cells that were not selected. For complex tables with merged cells, select the whole table.
- Very large documents may pause briefly while computed styles are read. A page's own copy event handler may also intercept the copy.

## Permissions and privacy

- `activeTab`: temporary access to the current tab when the user runs the shortcut or button
- `scripting`: runs the copy code in that tab
- `contextMenus`: adds the copy options to the toolbar button's right-click menu, and nothing to the menus of web pages
- `clipboardWrite`: writes to the clipboard (no read permission)
- `storage`: saves the copy options from the settings page and the button's menu (page content is not stored)
- `host_permissions: file:///*`: support for local file URLs. Actual access needs the user to allow access to file URLs.

`file:///*` in `host_permissions` cannot be removed. Chrome offers the **Allow access to file URLs** toggle only to extensions that declare file access in the manifest, and without that declaration `activeTab` alone cannot reach `file:///` pages, so the local Markdown workflow would not work. The toggle itself is off by default and the user has to turn it on.

Boksa does not ask for standing access to HTTP or HTTPS sites. It does not send data to a server, run analytics, load outside code, read the clipboard or store what you select. Local file paths are not included in the resulting HTML. Remote image URLs from the source page do remain, so whoever opens the pasted document may download those images later.

## Privacy policy

`PRIVACY.md` is the original and holds both the English and Korean text. `store/privacy.html` is the same content as a web page, for hosting elsewhere.

A Web Store listing needs a **public URL**. The policy on GitHub is that URL: enter `https://github.com/sungju/boksa-extension/blob/main/PRIVACY.md` in the privacy policy field of the Developer Dashboard. Change both files together when revising the policy; an automated check confirms that the two copies carry the same effective date.

## Languages

Every string a user sees is in `_locales/`, in **English and Korean**. That covers the extension's name and description, toolbar tooltip, shortcut descriptions, on-screen messages and errors. Chrome picks the file for the browser's language and falls back to English, the `default_locale`.

When adding a string, put the same key in both files. With a key in only one of them, Chrome shows an empty string without any error, so an automated check confirms that both files have the same keys and that every key used in the code exists. Unused keys also fail the check.

`copy.js` passes an English default with each call, because the tests run the same file in the page's main world, where there is no extension API. The isolated world used by the real extension has `chrome.i18n`, so translated strings appear there.

## Icons

`tools/icon.js` is the source, and `npm run icons` regenerates the PNGs. It renders with the Chrome already installed as a test dependency, so no image library is needed.

The artwork is drawn on a 128-unit grid and scaled down. Below 48px three bars blur together, so a separate drawing with two bars and thicker lines is used. The 16, 32, 48 and 128 sizes are generated into `icons/` and included in the package. The Web Store icon, `store/icon-128.png`, is made separately to Google's guidelines, with 96×96 artwork and 16px of transparent padding on each side of a 128×128 image. The 512 size is the source for promotional use. Neither goes into the package.

## Trying it out

Open `tests/fixture.html` in Chrome to see a heading, list, table, quote, highlighted code and a paste area. With file URL access allowed:

1. Select part of the heading or the code block and copy it with the shortcut.
2. Paste it with ⌘V into the paste area at the bottom of the page.
3. Copy only the second list item and check that its number starts at 5.
4. Check in the web editor you will actually use, too.
5. Paste into a plain-text editor and check that you get text rather than HTML tags.

Automated checks for developers (Node.js and Chrome required):

```sh
npm install --no-save playwright
node tests/run.cjs
```

The automated checks run in the real Chrome engine. They include: complete translation files and icon assets, matching effective dates in both copies of the privacy policy, strings resolved through `chrome.i18n`, partial heading selection, inline structure and links, list numbering, quotes, code colours and whitespace, tables, removal of unsafe HTML, omission of layout properties, task list state, empty cells, blocking of scripts and styles inside SVG, blocking of hidden text, blocking of `<title>` leaks, empty list items, selection boundaries, the `start` attribute, `data:` images, image alt text and size, light and dark canvases, whole-document selection, deeply nested list performance, the amount of inline style, the Async Clipboard fallback and empty selections, as well as the copy options, the toolbar button's menu and the paste targets.

The checks assert that the visible characters of both clipboard formats (`text/html` and `text/plain`) match. A difference between the two is the sign that content the user cannot see is travelling in the HTML alone.

Clipboard transport is mocked in the tests. Running the shortcut in an installed extension, writing to the system clipboard and pasting into particular web editors are outside what is checked automatically. The tests also run `copy.js` in the page's main world, so conditions are not exactly those of the isolated world the real extension uses.

## Files

- `manifest.json`: Manifest V3, permissions, shortcuts, icons
- `tools/build-firefox.cjs`: writes the Firefox package from the same files
- `background.js`: handles the shortcut, the button and its menu, shows success and errors
- `copy.js`: extracts the selection, inlines styles, writes the clipboard
- `_locales/en`, `_locales/ko`: every string a user sees
- `icons/`: extension icons at 16, 32, 48 and 128 (included in the package)
- `PRIVACY.md`: privacy policy (English and Korean)
- `SUPPORT.md`: help and how to report a problem (English and Korean)
- `tools/icon.js`, `tools/make-icons.cjs`: icon source and generator
- `store/`: material for the Web Store listing (not included in the package)
- `tests/fixture.html`: page for checking by hand
- `tests/run.cjs`: automated checks based on Chrome

## Chrome documentation

- [Commands API and shortcut limits](https://developer.chrome.com/docs/extensions/reference/api/commands)
- [The activeTab permission](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab)
- [Declaring permissions and file URL access](https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions)
- [URL match patterns](https://developer.chrome.com/docs/extensions/develop/concepts/match-patterns)
- [Loading an extension](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Support

Questions and problems: see [SUPPORT.md](https://github.com/sungju/boksa-extension/blob/main/SUPPORT.md).

## Licence

[MIT](LICENSE) © 2026 Sungju Kwon

## Trademarks

Boksa is not affiliated with or endorsed by Red Hat or Salesforce. Product names are trademarks of their owners.
