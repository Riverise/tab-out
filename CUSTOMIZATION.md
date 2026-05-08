# Hsichen Tab Out Customization Guide

This repository is the long-lived custom fork of Tab Out used by Riverise.
It is intentionally kept as an unpacked Chrome extension so the local code
is the source of truth.

## Current Customizations

The current custom baseline includes:

- bookmark support via the Chrome `bookmarks` API
- a two-column middle layout:
  - left column for bookmarks
  - right column for open tabs
- bookmark folder cards with compact grouped links
- a bundled Xiaohongshu/RedSearch icon fallback
- tests for bookmark normalization and layout structure

## Daily Use

Chrome loads the extension from the local `extension/` directory.

When code changes do not show up immediately:

1. Open `chrome://extensions`
2. Find `Hsichen Tab Out`
3. Click **Reload**
4. Open a new tab to verify the new behavior

## Restore On a New Machine

1. Clone your fork:

   ```bash
   git clone https://github.com/Riverise/tab-out.git
   cd tab-out
   git switch custom/hsichen
   ```

2. Open Chrome at `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the local `extension/` folder

After loading, Chrome should show the extension as `Hsichen Tab Out`.

## Branch and Remote Strategy

- `origin` points to your fork: `https://github.com/Riverise/tab-out.git`
- `upstream` points to the original project:
  `https://github.com/zarazhangrui/tab-out.git`
- `custom/hsichen` is the long-lived customization branch

Keep new personal features on `custom/hsichen`. Avoid doing long-term custom
work directly on `main`.

## Syncing From Upstream Later

Recommended flow:

```bash
git fetch upstream
git switch main
git merge upstream/main
git switch custom/hsichen
git merge main
```

If there are conflicts, prefer preserving the custom behavior documented in
this file unless you explicitly want to adopt the upstream version.

## Current Verification Commands

Use these after extension changes:

```bash
node --test tests/bookmark-utils.test.js tests/layout.test.js
node --check extension/app.js
node --check extension/bookmark-utils.js
jq empty extension/manifest.json
git diff --check
```
