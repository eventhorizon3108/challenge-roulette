# Challenge Roulette

A challenge and punishment roulette for gaming and drinking games. It installs as an app on Windows and Android, works offline, and links your devices with a code so they share the same lists.

## Install

- **Windows (Edge or Chrome):** open the site, then click **📲 Install** at the top, or use the install icon in the address bar.
- **Android (Chrome):** open the site, then tap **📲 Install**, or use the menu ⋮ → **Install app** / **Add to Home screen**.

## Link your devices

1. Open the app on both devices and go to **Setup → Link your devices**.
2. On one device, tap **Show a code**.
3. On the other, type that code and tap **Link**.

After that, games, challenges, punishments, passives, events and game settings stay in sync. A device that was closed or offline catches up the next time it opens online. Stats, drinks and sound settings stay on each device.

The lists are encrypted with the code on your device, then passed through two free public MQTT message servers (EMQX and HiveMQ, used together in case one is down). The servers only see scrambled data and keep the latest copy so the other device can collect it. If two devices both change their lists while apart, the most recent change wins.

## Put it online with GitHub Pages

In the repository on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, choose **main** and **/ (root)**, then **Save**. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

## Files

- `index.html`: the whole game
- `manifest.webmanifest`, `icons/`: what makes it installable
- `sw.js`: keeps a copy for offline use and loads updates when online
