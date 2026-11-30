# Personal github page

**See: [goorkamateusz.github.io](https://goorkamateusz.github.io)**

My little programing portfolio, links to my social media profiles, others activities,
quick presentation of my github projects and commercial projects that I have taken part.

(Here is also my little frontend-tech-playground so sorry for the possible mess in the code. 😏)

## Tech stack
- **React** + **TypeScript**
- **Vite** — build / dev-server toolchain with hot reload
- **Vitest** — component tests
- **react-router-dom v7** — client-side routing
- **markdown-to-jsx**, **react-markdown**, **marked** — Markdown rendering for content pages in [public/content/](public/content/)
- **react-syntax-highlighter** + **highlight.js** — code block highlighting
- **@testing-library/react** + **jest-dom** — component test utilities
- **gh-pages** — one-command deploy to the `gh-pages` branch
- GitHub API + [anuraghazra/github-readme-stats](https://github.com/anuraghazra/github-readme-stats) for project cards

## Requirements
- **Node.js 20+** and **npm 10+**
- Git (for `gh-pages` deploy)

## Installation
Install dependencies from the repository root before running build or test commands:

```bash
npm ci
```

`npm ci` installs the exact versions from `package-lock.json`, including `typescript`, `vite`, and `vitest`. It also creates the local `.bin` executables used by `npm run build` and `npm run test`.

On Windows, use Command Prompt or PowerShell. If dependencies were previously installed with the old CRA setup, remove `node_modules` and reinstall from the tracked lockfile:

```powershell
Remove-Item -Recurse -Force node_modules
npm ci
npm run build
npm test
```

## Develop (hot reload)
```bash
npm run dev
```
Starts the Vite dev server on [http://localhost:5173](http://localhost:5173) with Fast Refresh — file edits in [src/](src/) reload the browser automatically.

### VS Code Dev Container
Open the repository in VS Code, install the **Dev Containers** extension, then run **Dev Containers: Reopen in Container**. The container uses Node.js 20, restores dependencies with `npm ci`, and forwards the Vite development server from port 5173.

Other useful scripts:
```bash
npm test           # Vitest once
npm run test:watch # Vitest watch mode
npm run build      # production bundle in build/
```

## Deploy to GitHub Pages
The repo name `goorkamateusz.github.io` is a user site, so it publishes from the `gh-pages` branch and `homepage` in `package.json` points at the root domain.

```bash
npm run deploy
```
`predeploy` runs `npm run build` automatically, then `gh-pages -d build` force-pushes the `build/` folder to the `gh-pages` branch. GitHub Pages serves it within ~1 min at [https://goorkamateusz.github.io](https://goorkamateusz.github.io).

First-time setup: in the GitHub repo → *Settings → Pages*, set **Source = `gh-pages` branch, `/ (root)`**.
