# Toolhub website

Use the angled red pocketknife Toolhub mark in public/icon.svg. Tint public/folds.webp with the active palette. Default to Amethyst Purple in light mode. Save the color theme independently of light and dark mode. The header palette picker lists Amethyst Purple first, followed by Sunset Orange, Midnight Blue, Emerald & Gold and Earthy Sage & Stone. Use the shared variables in app/website.css for the launcher, tool panels and controls. Keep Electron independent.

## Navigation

Use a 760px launcher with category buttons in one row on desktop and two on mobile. Keep the category order stable. Command or Control + K focuses search or opens the tool switcher. Use arrows to select a result and Enter to open it.

Use one list in the library and switcher. Each row has a distinctive function-specific icon, tool name and short description. Keep descriptions visible on phones. Use a solid theme highlight fill for the selected category.

## Workspaces

Keep mode selection distinct from hover and keyboard focus. Place paired input and output fields side by side when space allows and stack them on phones. Respect reduced motion when switching themes.
