# engineering-app — Project Documentation

## Overview

`engineering-app` is a browser-based personal software-engineering learning workspace. It uses plain HTML, CSS, and JavaScript. There is no React, Vite, build process, backend, or account system.

Open `index.html` directly in a browser to use the application.

## Current project structure

```text
engineering-app/
├── index.html              Main learning workspace and left navigation
├── dsa-checklist.html      Separate JavaScript DSA checklist page
├── css/
│   ├── styles.css          Shared application/sidebar styles
│   └── .gitkeep
├── js/
│   ├── app.js              Navigation, selection, DSA content, import/export
│   └── .gitkeep
├── img/
│   └── .gitkeep
├── README.md
├── LICENSE
└── PROJECT_DOCUMENTATION.md
```

The old React/Vite files were removed: `package.json`, `tsconfig.json`, `vite.config.ts`, and `src/`.

## Main page: `index.html`

The main page contains:

- A dark navy learning workspace
- A collapsible left navigation
- Sections 1–20 of the engineering roadmap
- Subsections for the roadmap categories
- Active subsection highlighting
- Responsive mobile navigation drawer
- A right-side content area
- A DSA content view with tables

The left navigation currently includes these main sections:

1. Core Software Engineering
2. Programming Languages
3. Frontend and Mobile Development
4. Backend Engineering
5. Databases and Storage
6. AI and Machine Learning Fundamentals
7. Generative AI Development
8. RAG
9. AI Agents and Agentic Systems
10. AI Automation
11. AI-Assisted Software Development
12. System Design
13. Cloud Computing (AWS)
14. DevOps and Infrastructure
15. Security Engineering
16. Monitoring and Observability
17. MLOps and LLMOps
18. Data Engineering
19. Computer Science Fundamentals
20. Professional Engineering Skills

All main sections start collapsed when the page loads. Clicking a section expands or collapses it. Clicking a subsection applies the indigo active highlight.

## DSA page: `dsa-checklist.html`

Clicking `Data Structures and Algorithms (DSA)` opens `dsa-checklist.html`.

The page contains:

- A shared-style left navigation
- Active DSA navigation state
- JavaScript DSA industry checklist heading
- Introductory description
- Data Structures table
- Algorithms table
- Performance Optimization table
- Practical Moviu examples table
- Real-world usage columns

The DSA page uses smaller typography and tighter spacing than the original visual reference:

- Main heading: 15px
- Child headings/content: 14px
- Reduced page padding and table row spacing

## Styling

Shared styles are in `css/styles.css`.

Important current layout rules include:

- Sidebar width: approximately 300px
- Dark navy background
- Indigo active subsection background
- Left-aligned section and subsection text
- Reduced subsection indentation
- Removed vertical guide line and circular subsection markers
- Search box and local-storage status block are hidden from the left navigation

The DSA page has additional page-specific styles inside `dsa-checklist.html` because its checklist layout is different from the main workspace.

## JavaScript behavior

`js/app.js` handles:

- Topic expand/collapse behavior
- Subsection active highlighting
- Mobile navigation drawer
- Search filtering for visible subsection buttons
- DSA page navigation
- DSA right-side checklist content
- Basic note editing state
- JSON export/import controls

The DSA subsection specifically navigates to:

```text
dsa-checklist.html
```

If the file is moved or renamed, update the navigation link logic in `js/app.js`.

## Running at home

No installation is required.

1. Copy the complete `engineering-app` folder to the home computer.
2. Open `index.html` in a browser.
3. Click the DSA subsection to open `dsa-checklist.html`.

For a more reliable local server, run a simple static server from the project folder, for example:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000/index.html
```

## How to continue development

### Add a new main section

Add a new `<section class="topic">` inside the `<nav id="topics">` element in `index.html`.

Example:

```html
<section class="topic">
  <button class="topic-button">
    <strong>21. New Engineering Topic</strong>
    <span class="topic-chevron">⌄</span>
  </button>
</section>
```

### Add subsection content

Add buttons inside a `.subsections` container:

```html
<div class="subsections">
  <button class="sub">– <span>New subsection</span></button>
</div>
```

For dynamically-added roadmap content, add the section title and items to the `roadmap` object in `js/app.js`.

### Add a separate learning page

Create another HTML file beside `index.html`, link `css/styles.css`, and add a navigation action in `js/app.js` using:

```js
window.location.href = 'new-page.html';
```

## Important limitations

- The current page is static-file based.
- There is no real database or cross-device synchronization.
- Import/export is currently basic and should be expanded before relying on it for important data.
- Some roadmap subsection content is added dynamically by JavaScript.
- The shared navigation on `dsa-checklist.html` currently contains the main section labels and selected DSA links; it can be expanded with every subsection when needed.
- The DSA checklist currently contains the main tables requested in the screenshots, but not every possible extended note or learning explanation.

## Recommended next steps

1. Move all roadmap data into a dedicated JSON file.
2. Add real links for every subsection.
3. Add a proper Markdown/content editor.
4. Store notes in IndexedDB instead of only browser local storage.
5. Add a shared navigation component if the project later returns to a framework.
6. Test the layouts at desktop, tablet, and mobile widths.
