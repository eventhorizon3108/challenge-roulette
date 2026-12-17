# Challenge Roulette

A challenge and punishment roulette for gaming and drinking games. It installs as an app on Windows and Android, works offline, and links your devices with a code so they share the same lists.

## Install

- **Windows (Edge or Chrome):** open the site, then click **📲 Install** at the top, or use the install icon in the address bar.
- **Android (Chrome):** open the site, then tap **📲 Install**, or use the menu ⋮ → **Install app** / **Add to Home screen**.

## Link your devices

1. Open the app on both devices and go to **Setup → Link your devices**.
2. On one device, tap **Show a code**.
3. On the other, type that code and tap **Link**.

After that, games, challenges, punishments, passives, events and game settings stay in sync whenever both devices are open and online. Stats, drinks and sound settings stay on each device. A free public PeerJS server only introduces the two devices; the lists go straight between them.

## Put it online with GitHub Pages

In the repository on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, choose **main** and **/ (root)**, then **Save**. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

## Files

- `index.html`: the whole game
- `manifest.webmanifest`, `icons/`: what makes it installable
- `sw.js`: keeps a copy for offline use and loads updates when online
