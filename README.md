# FNDR — first edition

A responsive browser-based FNDR prototype: create independent searches, browse sample discoveries, save finds, and enable browser notifications.

## Try it

Open [FNDR on GitHub Pages](https://matteosurdi-beep.github.io/Fndr/) after the latest deployment completes. For notifications and offline support, use the HTTPS Pages site in a supported browser. Opening `index.html` directly from your computer will not enable service workers or notifications.

## What works

- Create, edit, and delete independent search profiles.
- Save and unsave discoveries.
- Keep profiles and saved finds in this browser using local storage.
- Opt in to a browser notification permission prompt and display a test notification.
- Installable/offline-capable web app foundation using a manifest and service worker.
- Responsive desktop and mobile layouts.

## Notifications: important limits

This version can show a test browser notification after you opt in. **It does not yet send real discovery alerts.** The discoveries are sample data and there is no server monitoring sources or sending notifications. A service worker can receive Web Push, but actual alerts while FNDR is closed require a push subscription plus a server that securely stores subscriptions and sends pushes when new discoveries arrive. That server component is not configured in this zero-cost prototype. Email and WhatsApp are not connected.

Notification permission is controlled by your browser/device. You can revoke it at any time in the site settings. Alerts may not be supported in every browser or device configuration.

## Data and privacy

Searches and saved items stay in this browser on this device; there is no account or cross-device sync. Do not enter sensitive personal information. The page uses Google Fonts when online; the app shell itself is cached for basic offline access.

## Run locally

Serve the repository with any static file server (for example `python3 -m http.server 8000`) and open `http://localhost:8000`. There are no build tools or dependencies. Browsers treat localhost as a secure context for service workers and notifications.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`. The app will be published at `https://matteosurdi-beep.github.io/Fndr/` after deployment completes.
