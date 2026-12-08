# Rich Text Editor UI Upgrade

A runnable recreation of the uploaded **RICH TEXT EDITOR UI UPGRADE** video, implemented in plain HTML, CSS and JavaScript.

## What is recreated

### Basic Text Editor
- Compact formatting toolbar.
- Editable content area with sample article text.
- Basic bold, italic, underline, bullets, alignment, undo and redo controls.
- Live word and character count.
- Save button persists editor HTML in browser localStorage.

### Premium Text Editor
- Rounded white editor card with soft shadow.
- Toolbar with undo/redo, paragraph and heading styles, bold, italic, underline, strikethrough, text color, alignment, bullets, numbering, link, image and more-tools actions.
- Editable content area.
- Live word and character count.
- Draft status and purple Save Changes button.
- Save Changes persists editor HTML in browser localStorage.

The sample content follows the text shown in the video:
- “The Future of Web Design”
- “Design is not just about how a website looks. It is about creating an experience that feels simple, intuitive and memorable.”
- “Better user experience”

## Source details visible in the video

The video shows the title **RICH TEXT EDITOR UI UPGRADE**, two editor cards labelled **BASIC TEXT EDITOR** and **PREMIUM TEXT EDITOR**, a rich toolbar and footer controls for word/character count and saving.

The code panels are visible but too small to reliably transcribe every source line. The HTML/CSS/JS in this project is a functional reconstruction based on the visible UI and interactions, not a byte-for-byte extraction of the creator's original complete source.

## Run

No packages or build step are required. Extract the ZIP and open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
rich-text-editor-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Notes

- Saved content is stored locally in the current browser using localStorage.
- Link and image toolbar actions ask for a URL.
- This is a front-end demo; it does not connect to a server or user account.
