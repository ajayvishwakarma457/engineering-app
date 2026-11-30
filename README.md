# engineering-app

A local-first personal engineering learning workspace built with HTML, CSS, and JavaScript.

## Run locally

Open `index.html` directly in your browser, or run `python3 -m http.server 8000` from the project folder and open [the learning workspace](http://localhost:8000/index.html).

After editing `includes/navigation.html`, run `python3 scripts/build-navigation.py` to refresh the sidebar for pages opened directly from disk.

## Storage and backups

Notes are saved in the current browser on the current device using browser storage. They do not sync between devices and may be lost if browser storage is cleared. Use Export regularly to download a JSON backup. Import validates the JSON first and asks for confirmation before replacing current data.

## Current limitations

This first version has no account, server sync, or collaboration. The storage adapter is isolated in `src/main.tsx` and can be moved to a small API/MongoDB repository later.
