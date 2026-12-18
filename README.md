# Challenge Roulette

A challenge and punishment roulette for gaming and drinking games. It installs as an app on Windows and Android, works offline, and links your devices with a QR code or a short code so they share the same lists.

## Install

- **Windows (Edge or Chrome):** open the site, then click **📲 Install** at the top, or use the install icon in the address bar.
- **Android (Chrome):** open the site, then tap **📲 Install**, or use the menu ⋮ → **Install app** / **Add to Home screen**.

## Link your devices

1. On one device, go to **Setup → Link your devices** and tap **🔗 Link a device**. It shows a QR code and a 6-character code.
2. On the other device, scan the QR code with the camera and open the link. Or open the app there and type the code under **Setup → Link your devices**. You can also send the link with **Copy link** or **Share link**.

That's it. Games, challenges, punishments, passives, events and game settings now stay in sync on every linked device, with no need to have them open at the same time: a device that was closed or offline catches up the next time it opens online. Stats, drinks and sound settings stay on each device. To add a third device, tap **➕ Add another device** to show the code again.

The lists are encrypted with the code on your device, then passed through two free public MQTT message servers (EMQX and HiveMQ, used together in case one is down). The servers only see scrambled data and keep the latest copy so other devices can collect it. Each change carries its own time stamp and deletions are remembered, so if devices change their lists while apart, all the changes are kept, and something deleted on one device doesn't come back from another.

## Put it online with GitHub Pages

In the repository on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, choose **main** and **/ (root)**, then **Save**. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

## Files

- `index.html`: the whole game
- `manifest.webmanifest`, `icons/`: what makes it installable
- `sw.js`: keeps a copy for offline use and loads updates when online
