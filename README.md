# personalsite

A personal website for experiments, projects, and an interactive anatomy quiz. The site is
structured as a lightweight static project suitable for GitHub Pages or Vercel deployments.

## Project structure

```
.
├── index.html          # Landing page with navigation to projects and the quiz
├── quiz/
│   └── index.html      # Dedicated anatomy quiz experience
└── assets/
    ├── css/
    │   └── styles.css  # Shared styling for the entire site
    └── js/
        ├── main.js     # Navigation and shared UI behavior
        └── quiz.js     # Quiz data + interaction logic
```

## Development

Because everything is static, you can open `index.html` directly in a browser or serve the folder
with any static file server (for example, `npx serve .`). Deployments with Vercel will expose the
quiz under `/quiz/` automatically.
