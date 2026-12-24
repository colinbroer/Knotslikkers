# Knotslikkers progression chart: setup guide

You will set up two free things:
- **Firebase** stores everyone's counts so all four of you see the same chart live.
- **GitHub Pages** shows the website at a link you can share.

Total time: about 20 minutes. Neither needs a credit card for this small use. The menu names below match what I know, but buttons sometimes move, so follow the idea if a label differs.

## Files in this folder
- `index.html`: the website itself. You normally never edit this.
- `items.js`: the list of stages and items. **This is the file you edit to adjust the chart.**
- `firebase-config.js`: where you paste your Firebase details (Part 1, step 4).
- `database.rules.json`: the database rules to paste into Firebase (Part 1, step 3).
- `download_icons.py`: downloads the item pictures (Part 4).

## Part 1: Firebase (the shared database)
1. Go to https://console.firebase.google.com and sign in with a Google account.
2. Click **Create a project**, name it `knotslikkers`, and turn Google Analytics **off**. Click create.
3. In the left menu open **Build > Realtime Database** and click **Create Database**. Choose a location close to you (Belgium, `europe-west1`, is a good one for the Netherlands) and pick **Start in locked mode**. Then open the **Rules** tab, replace everything with the contents of `database.rules.json`, and click **Publish**.
4. Click the gear icon next to Project Overview, then **Project settings**. Under **Your apps** click the web icon (`</>`), give it any nickname, skip hosting, and click **Register app**. Copy the values from the `firebaseConfig` block it shows. Paste them into `firebase-config.js`, replacing each `PASTE...`. The `databaseURL` line looks like `https://knotslikkers-default-rtdb.europe-west1.firebasedatabase.app`. If it is missing, copy it from the top of the Realtime Database page.

These values are not passwords, so it is fine that they end up on a public website. The protection is your group code (see below).

## Part 2: GitHub Pages (the website)
1. Create a free account at https://github.com.
2. Click **New repository**. Name it `knotslikkers`, set it to **Public**, and create it.
3. Click **uploading an existing file** (or Add file > Upload files). Drag in all the files from this folder: `index.html`, `items.js`, `firebase-config.js`, `database.rules.json`, `download_icons.py`, and the `icons` folder once you have icons. Click **Commit changes**.
4. Open **Settings > Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. After a minute or two your site is at `https://YOUR-USERNAME.github.io/knotslikkers/`.

## Part 3: First use and the group code
1. Open your site. It asks for a **group code**. Make up a long secret word with at least 8 letters or numbers, for example `knots-2026-licker`.
2. Press **Copy invite link** and send it to your group chat. Opening that link signs them in automatically.
3. Everyone then picks their own account (Knotserburg, knotshoofd, KnotsVocht or Knots Korst) under **I am...** and uses the + and - buttons.

The group code works like a password. Anyone who knows it can change the chart, and nobody can find it by browsing, so share it only with your group. To switch to a new code later, press **Change group code**; it starts a fresh, empty chart.

## Part 4: Pictures (optional but recommended)
The site already tries to load each icon from the OSRS wiki. To keep copies on your own site instead:
1. Install Python 3 on your computer if you do not have it.
2. Open a terminal in this folder and run `python3 download_icons.py`.
3. Upload the new `icons` folder to GitHub (Add file > Upload files).

If an icon is not found, the site shows the item name as text in the box. Add a line to `ALIASES` in the script if you know the exact wiki file name.

## Adjusting the chart later
1. On GitHub open `items.js` and click the **pencil** icon.
2. Edit a line, for example change the number needed:
   `["Zenyte shard",9]` becomes `["Zenyte shard",12]`.
   Add an item by adding a new line inside a stage, or a whole stage with a new `["Stage name",[ ... ]],` line.
3. Click **Commit changes**. The site updates within about a minute. Refresh your browser.

Important:
- Counts are saved under the item's name. **Do not rename an item you have already ticked**, or its count starts again from zero. Add a new item and delete the old one instead.
- Use the exact wiki name so the icon can be found.
- You can always send me the text of `items.js` plus what you want changed and I will give you the updated file to paste back.

## Wiki links
Clicking an item's picture or name opens its OSRS wiki page in a new tab. If one goes to the wrong page, add a line to `WIKI_PAGES` at the top of `items.js`, for example `"Zeal": "Zeal (prayer)"`, using the exact wiki page name.
