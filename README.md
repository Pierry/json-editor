<div align="center">

# JSON Editor

A modern, fast, and beautiful JSON editor built for developers.

[![CI](https://github.com/Pierry/json-editor/actions/workflows/ci.yml/badge.svg)](https://github.com/Pierry/json-editor/actions/workflows/ci.yml)
[![Deploy](https://github.com/Pierry/json-editor/actions/workflows/deploy.yml/badge.svg)](https://github.com/Pierry/json-editor/actions/workflows/deploy.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![MUI](https://img.shields.io/badge/MUI-7-007FFF?logo=mui&logoColor=white)](https://mui.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Firebase Hosting](https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase&logoColor=black)](https://contractor-7427c.web.app)

[**Live Demo**](https://contractor-7427c.web.app) · [Report Bug](https://github.com/Pierry/json-editor/issues) · [Request Feature](https://github.com/Pierry/json-editor/issues)

</div>

---

## Features

- **Auto-format on paste** — paste any JSON and it gets beautified instantly
- **Beautify button** — one-click formatting with configurable indentation
- **Indentation toggle** — switch between 2-space and 4-space indentation
- **Font size control** — increase or decrease editor font size
- **3 editor themes** — GitHub, Darcula, and Purple color schemes
- **Light & Dark mode** — Cloud Dancer (Pantone) light / soft black dark
- **Smart Enter** — maintains indentation, auto-indents after `{` and `[`
- **Undo/Redo** — full native undo support (`Cmd+Z` / `Ctrl+Z`)
- **Local storage** — save documents locally with auto-generated titles
- **Document list** — browse, load, and delete saved documents
- **JSON validation** — real-time error feedback for invalid JSON
- **Keyboard shortcuts** — `Cmd+S` save, `Cmd+Shift+F` format, `Tab` indent

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | [React 19](https://react.dev/) |
| Language | [TypeScript 5.9](https://www.typescriptlang.org/) |
| Build | [Vite 7](https://vite.dev/) |
| UI | [Material UI 7](https://mui.com/) (Material Design 3) |
| Fonts | [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (editor) · [Lexend](https://www.lexend.com/) (UI) |
| Hosting | [Firebase Hosting](https://firebase.google.com/products/hosting) |
| CI/CD | [GitHub Actions](https://github.com/features/actions) |

## Getting Started

### Prerequisites

- Node.js >= 20
- npm >= 10

### Installation

```bash
git clone https://github.com/Pierry/json-editor.git
cd json-editor
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── JsonEditor.tsx      # Editor textarea with smart behavior
│   └── DocumentList.tsx    # Saved documents list
├── hooks/
│   └── useLocalStorage.ts  # localStorage React hook
├── utils/
│   └── json.ts             # Format, validate, title generation
├── theme.ts                # Light/Dark + GitHub/Darcula/Purple themes
├── types.ts                # TypeScript interfaces
├── App.tsx                 # Main app with toolbar + actions
└── main.tsx                # Entry point
```

## Deployment

The app auto-deploys to Firebase Hosting on every push to `main`.

### Manual deploy

```bash
npm run build
firebase deploy --only hosting
```

## License

Distributed under the MIT License. See [LICENSE](./LICENSE) for details.

---

<div align="center">
  Made with <strong>React</strong>, <strong>TypeScript</strong>, and <strong>Material Design 3</strong>
</div>
