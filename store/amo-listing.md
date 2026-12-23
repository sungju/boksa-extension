# Firefox Add-ons (AMO) listing — Boksa

Everything the AMO Developer Hub asks for, in the order its submission pages ask
for it. Build the upload with `npm run package:firefox`. Up to date for **1.7.0**
(30 November 2026).

Developer Hub: https://addons.mozilla.org/developers/addon/submit/distribution

## 1. How to distribute

**On this site** (listed). Mozilla reviews listed add-ons; Firefox then installs
and updates them from addons.mozilla.org.

## 2. Upload version

| Field | Value |
|---|---|
| File | `boksa-firefox-1.7.0.zip` (manifest at the archive root) |
| Compatible platforms | **Firefox** only. Untick Firefox for Android: Boksa is driven by a keyboard shortcut and local `file://` pages |

The automatic validation should report no errors and no warnings
(`web-ext lint` 10.8 gives 0 / 0 / 0).

## 3. Source code

**No.** Boksa has no build step: every file in the package is the source as
written, unminified and unbundled.

## 4. Describe add-on

| Field | Value |
|---|---|
| Name | Comes from `_locales/*/messages.json` (`extName`): "Boksa — Markdown Rich Copy" |
| Add-on URL | `boksa` (if taken: `boksa-markdown-rich-copy`) |
| Summary | `Copy selected Markdown as rich HTML with the page's own styles intact.` (the English `extDescription`; paste only the sentence) |
| Description | The English text below |
| This add-on is experimental | No |
| Requires payment, non-free services or software | No |
| Categories | Other |
| Support email | Leave empty (support is through GitHub) |
| Support website | https://github.com/sungju/boksa-extension/blob/main/SUPPORT.md |
| License | MIT/X11 License |
| This add-on has a privacy policy | Leave unticked. Boksa collects nothing, and the manifest declares `data_collection_permissions: none`; `PRIVACY.md` is written for Chrome |
| Notes to reviewer | The text in "Notes to reviewer" below |

### Description — English

```
Boksa copies a selection of rendered Markdown as rich HTML, carrying the page's own computed styles with it. Paste into a web editor, email or document and it looks the way it did on screen — colours, fonts, code highlighting, tables and lists included.

HOW TO USE
1. Open a rendered Markdown page (a Markdown viewer, a docs site, a README preview).
2. Select the part you want, or select nothing to copy the whole page.
3. Press Control+Shift+9 (Control+Shift+8 as an alternate), or click the Boksa toolbar button.
4. Paste with ⌘V / Ctrl+V into your editor.

By default the copy is shaped for Salesforce comments that are also shown in the Red Hat Customer Portal. For other editors, email and documents, set Paste target to "Any editor" in the options.

WHAT IS PRESERVED
• Headings, bold/italic, links (made absolute), inline code and code blocks with syntax highlighting
• Tables with borders, backgrounds and alignment, ordered and unordered lists with their numbering, block quotes, task-list checkboxes
• Colour, background, font, size, weight, spacing, borders and radius from the page's computed styles
• Partial selections keep only what you selected, with the surrounding structure they need
• Line numbers, outlines, code labels and other text the page marks as not selectable are left out, as in an ordinary copy

YOUR CHOICE OF OUTPUT (right-click the toolbar button, or about:addons → Boksa → Options)
• Backgrounds: keep all, keep only code backgrounds, or none — very light text meant for a dark page switches to the editor's text colour
• Paste target: Salesforce comments that are also shown in the Red Hat Customer Portal (the default), Salesforce Lightning rich-text fields (case comments, email), or any editor
• In both Salesforce targets, callouts such as [!NOTE] become titled quotes with an icon, task lists get clear done and not-done marks, and x², H₂O, definition lists and underlines come through
• Also in both Salesforce targets, KaTeX formulas are copied as their TeX source and Mermaid diagrams in Markdown Lens as their source. Salesforce drops pasted images, so each image becomes a link to it, or only its description when the address is private or carries a key
• Backgrounds behind text (inline code, highlights): keep, soften to a pale tint, or remove
• Code blocks: standard HTML, or editor-safe with line breaks and indentation fixed in place for Google Docs, Gmail and similar editors
• Syntax highlighting colours on or off
• Keep the page's fonts, or let the editor's font apply while code stays monospaced

SAFE BY DESIGN
• Scripts, event handlers, form controls, unsafe links and invisible text are stripped from the copied HTML
• Local file paths in links and images are removed, so they do not carry your account name into a pasted document
• Inline styles are written only where they differ, keeping the HTML small enough for editors that truncate large pastes

LOCAL FILES
Boksa also works on Markdown files opened as file:/// addresses, when a Markdown viewer renders them on that same address. If Firefox lists it, allow access to local files in about:addons → Boksa → Permissions.

GOOD TO KNOW
• Firefox does not let extensions run on about: pages, addons.mozilla.org, or pages that belong to another extension.
• Selections inside frames or Shadow DOM are not supported. Background images and text added by CSS are left out, and so are inline SVG diagrams, except where a Salesforce target copies a diagram's source.
• An editor that removes pasted styles will still remove them.

PRIVACY
Boksa runs only when you press the shortcut or click the button, only on that tab. It collects nothing and sends nothing to us or anyone else; the only thing it saves is your own settings, which Firefox Sync may carry to your other devices with your other add-on settings. There is no analytics and no remote code.

Shortcuts can be changed in about:addons → gear menu → Manage Extension Shortcuts, or with "Change keyboard shortcuts" in Boksa's options.

Boksa is not affiliated with or endorsed by Red Hat or Salesforce. Product names are trademarks of their owners.

Made by Sungju Kwon — https://github.com/sungju/boksa-extension
```

### Description — 한국어 (add as a second locale after submitting)

```
Boksa는 렌더링된 Markdown에서 선택한 부분을 페이지의 계산된 스타일과 함께 Rich HTML로 복사합니다. 웹 편집기, 메일, 문서에 붙여넣으면 색상, 글꼴, 코드 하이라이트, 표와 목록까지 화면에서 보던 모습 그대로 나타납니다.

사용 방법
1. Markdown 뷰어, 문서 사이트, README 미리보기 등 렌더링된 Markdown 페이지를 엽니다.
2. 복사할 부분을 선택합니다. 아무것도 선택하지 않으면 페이지 전체를 복사합니다.
3. Control+Shift+9(대체 키 Control+Shift+8)를 누르거나 툴바의 Boksa 버튼을 클릭합니다.
4. 편집기에 ⌘V / Ctrl+V로 붙여넣습니다.

기본 설정에서는 Red Hat 고객 포털에도 표시되는 Salesforce 댓글에 맞춰 복사합니다. 다른 편집기, 메일, 문서에 붙여넣으려면 옵션에서 붙여넣을 곳을 "모든 편집기"로 바꾸세요.

보존하는 항목
• 제목, 굵게/기울임, 링크(절대 주소로 변환), 인라인 코드, 구문 강조가 적용된 코드 블록
• 테두리, 배경, 정렬이 있는 표, 번호가 유지되는 순서/비순서 목록, 인용문, 작업 목록 체크 상태
• 페이지의 계산된 스타일에서 가져온 글자색, 배경, 글꼴, 크기, 굵기, 간격, 테두리, 모서리
• 일부만 선택하면 선택한 부분만, 필요한 상위 구조와 함께 복사
• 줄 번호, 목차, 코드 블록 이름표처럼 페이지가 선택할 수 없게 표시한 글자는 일반 복사처럼 제외

원하는 결과물 선택 (about:addons → Boksa → 옵션)
• 배경색: 모두 유지, 코드 배경만 유지, 사용 안 함 — 어두운 페이지의 아주 밝은 글자는 편집기의 글자색으로 바뀜
• 붙여넣을 곳: Red Hat 고객 포털에도 표시되는 Salesforce 댓글(기본값), Salesforce Lightning 서식 입력란(케이스 댓글, 이메일), 또는 모든 편집기
• 두 Salesforce 대상에서는 [!NOTE] 같은 콜아웃이 아이콘과 제목이 있는 인용문이 되고, 작업 목록은 완료와 미완료가 뚜렷이 표시되며, x², H₂O, 정의 목록, 밑줄도 유지됩니다
• 두 Salesforce 대상에서는 KaTeX 수식이 TeX 원문으로, Markdown Lens의 Mermaid 다이어그램이 원문으로 복사됩니다. Salesforce는 붙여넣은 이미지를 버리므로 이미지는 그 이미지로 가는 링크가 되며, 주소가 내부용이거나 키를 담고 있으면 설명만 남습니다
• 글자 배경(인라인 코드, 강조 표시): 유지, 연하게, 제거
• 코드 블록: 표준 HTML, 또는 Google Docs·Gmail 등을 위해 줄바꿈과 들여쓰기를 고정하는 편집기 호환 방식
• 구문 강조 색상 켜기/끄기
• 페이지 글꼴 유지, 또는 편집기 글꼴 사용(코드는 고정폭 유지)

안전한 설계
• 스크립트, 이벤트 핸들러, 폼 요소, 위험한 링크, 화면에 보이지 않는 텍스트는 복사 결과에서 제거
• 링크와 이미지의 로컬 파일 경로를 제거해 사용자 계정 이름이 붙여넣은 문서에 딸려 가지 않음
• 인라인 스타일은 달라지는 곳에만 기록해, 큰 붙여넣기를 잘라내는 편집기에서도 문제가 적음

로컬 파일
같은 file:/// 주소에서 Markdown 뷰어가 렌더링한 Markdown 파일에서도 동작합니다. Firefox에 해당 항목이 보이면 about:addons → Boksa → 권한에서 로컬 파일 접근을 허용하세요.

알아두기
• Firefox는 about: 페이지, addons.mozilla.org, 다른 확장 프로그램의 페이지에서 확장 프로그램을 실행하지 못하게 합니다.
• 프레임이나 Shadow DOM 안의 선택 영역은 지원하지 않습니다. 배경 이미지와 CSS로 추가된 글자는 제외되며, 인라인 SVG 다이어그램도 Salesforce 대상에서 원문을 복사하는 경우를 빼면 제외됩니다.
• 붙여넣은 스타일을 제거하는 편집기에서는 스타일이 제거됩니다.

개인정보
Boksa는 단축키나 버튼을 누를 때 해당 탭에서만 실행됩니다. 어떤 정보도 수집하거나 외부로 보내지 않으며, 저장하는 것은 사용자의 설정뿐입니다(Firefox 동기화가 다른 부가 기능 설정과 함께 다른 기기로 옮길 수 있음). 분석 도구나 원격 코드도 없습니다.

단축키는 about:addons → 톱니바퀴 메뉴 → 확장 기능 단축키 관리, 또는 Boksa 옵션의 "단축키 변경"에서 바꿀 수 있습니다.

Boksa는 Red Hat 또는 Salesforce와 제휴하거나 이들의 보증을 받은 제품이 아닙니다. 제품 이름은 각 소유자의 상표입니다.

제작: Sungju Kwon — https://github.com/sungju/boksa-extension
```

### Notes to reviewer

```
Boksa copies the user's selection on a rendered Markdown page as rich HTML. There is no build step: the package files are the source as written (https://github.com/sungju/boksa-extension), unminified.

It runs only on a user action: the toolbar button or the Ctrl+Shift+9 / Ctrl+Shift+8 command (Control on macOS). background.js then uses activeTab + scripting to inject color.js and copy.js into that one tab; copy.js reads the selection and its computed styles, builds sanitised HTML in memory and writes it with the clipboard (clipboardWrite). It never reads the clipboard.

No network requests, no remote code, no analytics. storage.sync holds only the copy options. contextMenus puts those options in the toolbar button's own right-click menu (action context only). host_permissions file:///* lets it work on local Markdown files opened as file:// URLs.

To test: open any rendered Markdown page (for example https://github.com/sungju/boksa-extension), select some text, press Ctrl+Shift+9 or click the toolbar button, and paste into a rich-text editor. A green "Copied with styles" message and an OK badge confirm the copy.
```

## After submitting: Edit Product Page

| Field | Value |
|---|---|
| Icon | Upload `store/icon-128.png` under Images: AMO does not take the manifest icon and shows a puzzle piece until you do |
| Screenshots | `store/screenshot-1-copy-en.jpg` to `-5-options-en.jpg`, in order (1280×800). They show rendered pages, not browser chrome, so they hold for Firefox too |
| Homepage | https://github.com/sungju/boksa-extension |
| Tags | None. AMO only offers a fixed list (ad blocker, dark mode, privacy, search, …) and none of it fits Boksa |
| Korean listing | Switch the locale to 한국어 and paste the Korean description; screenshots: the `-ko` files |
