# Personal github page

**See: [goorkamateusz.github.io](https://goorkamateusz.github.io)**

My little programing portfolio, links to my social media profiles, others activities,
quick presentation of my github projects and commercial projects that I have taken part.

(Here is also my little frontend-tech-playground so sorry for the possible mess in the code. 😏)

## Tech stack
- **React 18** + **TypeScript 4.9** — UI framework and typing
- **Create React App** (`react-scripts`) — build / dev-server toolchain (hot reload via webpack-dev-server)
- **react-router-dom v6** — client-side routing
- **markdown-to-jsx**, **react-markdown**, **marked** — Markdown rendering for content pages in [public/content/](public/content/)
- **react-syntax-highlighter** + **highlight.js** — code block highlighting
- **@testing-library/react** + **jest-dom** — component tests
- **gh-pages** — one-command deploy to the `gh-pages` branch
- GitHub API + [anuraghazra/github-readme-stats](https://github.com/anuraghazra/github-readme-stats) for project cards

## Requirements
- **Node.js 18+** and **npm 9+** (CRA 5 / react-scripts works best on these)
- Git (for `gh-pages` deploy)

## Install
```bash
git clone https://github.com/goorkamateusz/goorkamateusz.github.io.git
cd goorkamateusz.github.io
npm install
```

> ⚠️ `package.json` currently pins `react-scripts` to `^0.0.0`, which installs an empty placeholder and breaks `npm start` / `npm run build`. Restore it to `"react-scripts": "5.0.1"` before installing.

## Develop (hot reload)
```bash
npm start
```
Starts the CRA dev server on [http://localhost:3000](http://localhost:3000) with Fast Refresh — file edits in [src/](src/) reload the browser automatically.

Other useful scripts:
```bash
npm test           # Jest in watch mode
npm run build      # production bundle in build/
```

## Deploy to GitHub Pages
The repo name `goorkamateusz.github.io` is a user site, so it publishes from the `gh-pages` branch and `homepage` in `package.json` points at the root domain.

```bash
npm run deploy
```
`predeploy` runs `npm run build` automatically, then `gh-pages -d build` force-pushes the `build/` folder to the `gh-pages` branch. GitHub Pages serves it within ~1 min at [https://goorkamateusz.github.io](https://goorkamateusz.github.io).

First-time setup: in the GitHub repo → *Settings → Pages*, set **Source = `gh-pages` branch, `/ (root)`**.
