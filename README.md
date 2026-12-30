# Toolhub

![toolhub](https://github.com/user-attachments/assets/82538cc2-203c-49b1-a98d-726a7e08090f)

[toolhub.run](https://toolhub.run/)

Toolhub is a collection of fast, privacy‑friendly web utility tools. The goal is to provide small, focused tools that run fully in the browser whenever possible, minimizing data transfer and keeping workflows snappy. It is designed for developers, designers, and everyday users who need quick, reliable utilities such as formatters, generators, converters, and lookups.

## Features

- 🧩 Modular tool pages and shared UI components
- 🌗 Theme support
- ✅ TypeScript throughout
- 🔒 Privacy‑friendly, client‑first approach where feasible
- 📚 Knowledge sections to explain concepts behind tools

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind css
- Pnpm

## Getting started

### Prerequisites

- Node.js 18+
- Pnpm 8+

### Install

```bash
pnpm install
```

### Run in development

```bash
pnpm dev
```

### Build and start

```bash
pnpm build
pnpm start
```

## Project structure

```bash
app/                  # App Router pages and layouts
	tools/              # Individual tools
components/           # Shared UI components
constants/            # Tool metadata and categories
lib/                  # Utilities
public/               # Static assets
styles/               # Global styles
```

## Tool coverage

Toolhub includes (but isn’t limited to):

- Encoding and conversion utilities
- Formatters and validators
- Generators (UUID, password, QR, etc.)
- Inspectors and parsers (JSON, JWT, URL, user-agent)
- Visual aids (color tools, SVG preview)
- Learning and practice tools (quizzes, typing exercises)

## Adding a new tool

1. Create a new folder under `app/tools/<tool-name>`.
2. Add a `page.tsx` entry point.
3. (Optional) Add `knowledge.md` with a `# Title`, a blank line, a one-line description, then `##` sections. Import it as `guide` and render `<KnowledgeSection markdown={guide} />` inside `ToolLayout`. See [the hash generator](app/tools/hash-generator/page.tsx).
4. Register the tool in `constants/tools.tsx` and assign a category in `constants/categories.tsx` if needed.

## Toolhub for macOS

The [desktop architecture guide](docs/desktop-architecture.md) traces a launch from the global shortcut to a tool page and explains how the web interface becomes a Mac app.

Use Node.js 24 and pnpm 12 on a Mac. Run `pnpm install --frozen-lockfile` and then `pnpm desktop:dev`. This builds a static snapshot and opens Electron. Run it again after editing the UI. The desktop app runs without a Next.js server. IP Lookup requires internet access.

Press **Option + Space** from any app to search, use the arrow keys and press Return to open a tool. Escape dismisses the launcher. Change the shortcut in **Toolhub → Settings**. Inside Toolhub, **Command + K** still opens search. Switching tools can discard unfinished input.

Closing the window keeps the shortcut active. Click the Dock icon to restore the window or press **Command + Q** to quit.

### Build and test

- `pnpm desktop:build` exports the shared UI and compiles Electron. It runs `pnpm desktop:check` to verify tool links and generate the launcher's route list.
- `pnpm desktop:test` runs an offline Electron smoke test with a temporary profile. It opens real windows and briefly registers shortcuts.
- `pnpm desktop:dist` creates a DMG for the current architecture in `build/release/`. Use `CSC_IDENTITY_AUTO_DISCOVERY=false pnpm desktop:dist` for a private unsigned test build. Run `pnpm desktop:test --packaged` to exercise the packaged app archive with the local Electron runtime.
- To create both installers locally, run `pnpm desktop:build`, `node scripts/stage-desktop.mjs` and `pnpm desktop:package --arm64 --x64`.

Run web and desktop builds sequentially because both use `.next/`. Register new tools in the shared catalog and ensure each route supports static export.

### Prepare a GitHub release

To publish without Apple credentials, push a tag matching `desktop-v<package.json version>-unsigned`. After both builds pass, the workflow publishes the Apple Silicon and Intel DMGs with SHA-256 checksums. These builds lack Developer ID signing and Apple notarization. macOS may block them on first launch.

For a signed release, configure the GitHub environment `desktop-signing` with a Developer ID Application certificate in `CSC_LINK`, its password in `CSC_KEY_PASSWORD`, and the notarization secrets `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD` and `APPLE_TEAM_ID`.

Pushing a tag matching `desktop-v<package.json version>` runs the [desktop release workflow](.github/workflows/desktop-release.yml). It signs and notarizes separate Apple Silicon and Intel installers and creates a draft after both builds pass. Before publishing, install each DMG on a matching Mac and check first launch offline, shortcut persistence after restart, window close and Quit.

## Deployment

This project is ready for deployment on Vercel or any platform that supports Next.js.

## Attributes

Powered by [v0.app](https://v0.app) and [GitHub Copilot](https://github.com/features/copilot)
