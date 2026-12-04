# FNDR — first edition

A responsive, browser-based prototype of FNDR: describe what matters, keep independent searches, and collect discoveries in one place.

## Try it

Open [the FNDR GitHub Pages app](https://matteosurdi-beep.github.io/Fndr/) once Pages has finished deploying. You can also download this repository and open `index.html` directly in a modern browser. No build tools or account setup are required.

## What works in this edition

- Create and refine multiple independent search profiles.
- Set each search’s name, description, location, and update preference.
- Browse a sample discovery feed and open discoveries for an individual search.
- Save and unsave discoveries.
- Keep profiles and saved items in browser local storage, so they persist on the same device and browser.
- Responsive desktop and mobile layouts.

## Prototype boundaries

The discoveries are illustrative sample data; this first edition does not yet connect to live search sources, an AI service, notifications, or a user account/database. Browser storage is local to this device and is not shared across browsers. Those integrations need real data sources and a backend.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. There are no dependencies or build step.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. GitHub will publish the app at `https://matteosurdi-beep.github.io/Fndr/` after the Pages deployment completes.
