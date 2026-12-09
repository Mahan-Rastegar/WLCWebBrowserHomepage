# Minimalist Browser Homepage

A lightweight, glassmorphic browser start page built with vanilla HTML, modular CSS, and ES6 JavaScript.
It displays a live 12-hour clock, formatted date, dynamic time-of-day greetings, animated background gradients,
and customizable quick-link tiles.

![Homepage Preview](./assets/images/Screenshot.png)

## Features

- **Live Clock & Date:** Updates every second with a 12-hour clock format and ordinal date formatting.
- **Dynamic Time-of-Day Themes:** Automatically switches the greeting and animated CSS gradient background based on
the current hour (*Morning*, *Afternoon*, *Evening*, and *Late Night*).
- **Glassmorphism UI:** Centered frosted-glass card with smooth hover transitions and responsive sizing.
- **JSON Driven Quick Links:** Shortcut icons are loaded dynamically from `src/data/tiles.json` no HTML editing required to add or rearrange links.
- **Zero Build Step:** Built with native ES modules and modern CSS with no external JavaScript frameworks or bundlers required.

## Project Structure

```text
browser-homepage/
├── index.html                    # Semantic HTML entry point
├── README.md                     # Project documentation
├── assets/
│   └── images/
│       ├── favicon.png           # Browser tab icon
│       └── preview.jpg           # Screenshot for documentation
└── src/
    ├── data/
    │   └── tiles.json            # Quick-link shortcut definitions
    ├── styles/
    │   ├── main.css              # Master stylesheet importing all modules
    │   ├── base.css              # Resets, typography, and layout defaults
    │   ├── animations.css        # Keyframe animations
    │   ├── themes.css            # Time-of-day background gradients
    │   └── components/
    │       ├── glass.css         # Glassmorphism card container
    │       ├── clock.css         # Greeting, clock, and date typography
    │       └── icons.css         # Quick-link layout and hover effects
    └── js/
        ├── main.js               # App entry point and 1-second update loop
        ├── utils/
        │   └── timeUtils.js      # Pure date/time formatting helpers
        └── modules/
            ├── clock.js          # Clock and date DOM renderer
            ├── theme.js          # Greeting and theme class controller
            └── tiles.js          # Fetches and renders tiles from JSON
```

## Getting Started

Because this project uses native ES modules (`type="module"`) and `fetch()` to load `tiles.json`, opening `index.html`
directly via `file://` will be blocked by browser CORS policies. Serve the project with any lightweight local server:

### Option 1: Node.js (`npx serve`)

```bash
npx serve .
```

### Option 2: Python

```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## Customization

### Editing Quick-Link Tiles

Open `src/data/tiles.json` to add, remove, or reorder shortcuts. Any [Font Awesome 6](https://fontawesome.com/icons) icon class is supported:

```json
[
    { "name": "YouTube",  "url": "https://www.youtube.com/", "icon": "fa-brands fa-youtube" },
    { "name": "GitHub",   "url": "https://github.com/",      "icon": "fa-brands fa-github" },
    { "name": "LinkedIn", "url": "https://www.linkedin.com/","icon": "fa-brands fa-linkedin" },
    { "name": "Reddit",   "url": "https://www.reddit.com/",  "icon": "fa-brands fa-reddit" },
    { "name": "Gmail",    "url": "https://mail.google.com/", "icon": "fa-solid fa-envelope" }
]
```

### Customizing Time-of-Day Gradients
Edit the gradient colors in `src/styles/themes.css` under `.theme-morning`, `.theme-afternoon`, `.theme-evening`,
and `.theme-late-night`. To change the hour thresholds or greeting text, update `getTimePhase()` in `src/js/utils/timeUtils.js`.

## Using as Your Browser Homepage

1. **GitHub Pages:** Push this repository to GitHub, enable **Settings → Pages**, and set the generated URL as your browser's homepage or new-tab URL.
2. **Browser Extension:** Add a `manifest.json` with `chrome_url_overrides` pointing `newtab` to `index.html` and load it as an unpacked extension.

## Note:

This Project is inspired by:
https://github.com/k-capehart/Web-Browser-Homepage
