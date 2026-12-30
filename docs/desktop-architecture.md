# Toolhub desktop architecture

Toolhub bundles the Next.js interface with Electron so local tools work on the first launch, even offline. The website and Mac app share the same [tool catalog](../constants/tools.tsx), search logic and tool pages. Each desktop release contains a snapshot of that code. Deploying the website leaves installed apps unchanged.

## What runs on the Mac

```text
                        macOS global shortcut
                                  │
                                  ▼
                    Electron main process
                  windows · shortcuts · files
                       ▲              │
           choose(path)│              │ open(path)
                       │              ▼
              Launcher panel       Main window
              search results       Next.js router and tools
                       │              │
                       └──────┬───────┘
                              ▼
                       toolhub://app/
                     bundled files in out/
```

[Electron’s main process](../electron/main.ts) takes a single-instance lock and creates two windows. Both load the same local URL. Each window has its own renderer, the process that runs the React interface. The launcher starts hidden, so pressing the shortcut can reveal it without starting another app.

The [preload script](../electron/preload.ts) runs before the page and exposes a small API as `window.toolhub`. The launcher receives `--toolhub-launcher`, which tells the script to expose the panel API. The [desktop component](../components/desktop.tsx) uses that API to render the compact search panel or the main tool interface.

Both renderers run in a sandbox with context isolation enabled and Node.js access disabled. The main process checks which window sent each message. The panel can request a tool or dismiss itself. The main window can listen for navigation and settings requests and ask to save a shortcut.

## Opening JSON Formatter from another app

1. Press **Option + Space**. The main process shows the floating panel on the display containing the pointer.
2. Type `json`. The panel uses the same [launcher component](../components/tools-grid.tsx) and [search function](../lib/tool-search.ts) as the website.
3. Select JSON Formatter and press Return. The panel sends `choose` with the path `/tools/json-formatter`. The search query stays in the panel.
4. The main process checks the sender and looks up the path in `build/electron/routes.json`. It ignores unknown paths. For a valid path it hides the panel, restores the main window and sends the `open` action on the `desktop` channel.
5. The main window calls `router.push('/tools/json-formatter')`. Normal web navigation applies, so changing tools can discard unfinished input.

Escape, loss of focus or pressing the shortcut again hides the panel without navigating. **Command + K** stays inside the current Toolhub window.

## How offline navigation works

The [protocol handler](../electron/protocol.ts) resolves requests against the packaged export. A local URL gives root-relative assets and tool links a common origin without running a Next.js server.

| Request | File in the export |
| --- | --- |
| `toolhub://app/` | `out/index.html` |
| `toolhub://app/tools/json-formatter` | `out/tools/json-formatter.html` |
| `toolhub://app/tools/json-formatter.txt` | `out/tools/json-formatter.txt` |
| `toolhub://app/favicon.svg` | `out/favicon.svg` |

A direct page load uses HTML. The Next.js router can fetch the exported navigation data during a tool switch. The handler rejects malformed paths and parent-directory segments. Network requests from tools remain separate. For example, [IP Lookup](../app/tools/ip-lookup/page.tsx) can open offline but needs a connection to fetch an address.

## Window and shortcut lifetime

| Action | Result |
| --- | --- |
| Close the main window | Electron hides the window. The current page stays loaded and the shortcut remains active. |
| Click the Dock icon or launch Toolhub again | The existing instance brings its main window forward. |
| Choose **Toolhub → Settings** | The main process sends the active shortcut to the settings dialog. |
| Quit with **Command + Q** | Electron releases global shortcuts and exits. |

[Shortcut registration](../electron/shortcuts.ts) reads `launcher-shortcut` from Electron’s per-user data directory at startup. The default is `Alt+Space`, displayed as Option + Space. If registration fails, the main process opens Settings when the renderer signals that it is ready.

When the user saves a replacement, Toolhub registers the new combination, writes it to disk and then releases the old one. A registration conflict leaves the old shortcut active. If the file write fails, Toolhub unregisters the replacement.

## From web source to installer

1. **Export the interface.** `pnpm desktop:build` sets `NEXT_PUBLIC_DESKTOP=1` for the [Next.js build](../next.config.mjs). The [root layout](../app/layout.tsx) enables the desktop component and skips web analytics and service worker registration. The regular web build still generates its service worker.
2. **Compile and check routes.** TypeScript emits the Electron code into `build/electron/`. The [route check](../scripts/check-desktop.mjs) reads tool links from `out/index.html`, verifies matching HTML and text files and writes the route list the main process accepts.
3. **Stage the app.** The [staging script](../scripts/stage-desktop.mjs) recreates `build/desktop-stage/` with a minimal package manifest, compiled Electron files and the export excluding `sw.js`. A workspace boundary keeps the website’s dependencies out of the installer.
4. **Package and release.** [Electron Builder](../electron-builder.yml) produces DMGs under `build/release/`. The [release workflow](../.github/workflows/desktop-release.yml) builds Apple Silicon and Intel packages separately. Tags ending in `-unsigned` publish both DMGs with checksums and a warning. Standard release tags require signing and notarization and create a draft for review.

## When adding a tool

Follow the [web tool instructions](../README.md#adding-a-new-tool). Keep the route statically exportable and check that it appears in the exported home page. The route check only sees links rendered there. A missing catalog entry can therefore escape validation.

Run `pnpm desktop:build` followed by `pnpm desktop:test`. The [smoke test](../scripts/smoke-desktop.cjs) exercises the launcher and JSON Formatter offline and opens every generated route. Test the new tool’s own inputs and results separately. See [build and test](../README.md#build-and-test) for packaged checks.
