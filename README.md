# FNDR

**Tell us what matters. We keep looking.**

FNDR is a responsive discovery-app prototype. It currently uses illustrative sample discoveries and stores searches locally in the browser.

## Editions

- [Original edition](https://matteosurdi-beep.github.io/Fndr/)
- [Slate edition — charcoal, stone, and deep blue](https://matteosurdi-beep.github.io/Fndr/masculine/)
- [Clear edition — bold, larger type, high contrast](https://matteosurdi-beep.github.io/Fndr/clear/)

The Slate and Clear editions are alternate visual directions; all editions share sample discovery content, search controls, and local browser storage.

## Current features

- Create, edit, and delete independent search profiles.
- Save and unsave sample discoveries.
- Browser-local persistence for profiles and saved finds.
- Opt-in browser notification test and installable/offline foundation in the original edition.
- Responsive layouts for desktop and mobile.
- Proposed donation and subscription support options, not yet connected to payments.

## Prototype limits

Discoveries are sample data. There is no live source monitoring, account system, cross-device synchronization, email delivery, WhatsApp integration, or backend push service. Searches and saved items stay in the current browser and device. Avoid entering sensitive information.

## Run locally

Serve the repository with any static file server, then open `index.html`. For example: `python3 -m http.server 8000`. No build tools or dependencies are required.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`. All editions will then be available at the links above after Pages finishes deploying.
