# ITCS Munich — special edition

A small, unofficial parody invitation inspired by the conference format. Everything runs locally; there are no dependencies, accounts, or build steps.

## Personalise it

Open `config.js` in a text editor. Change the date, time, venue, address, host and workshop text between the quotation marks. Keep the punctuation around the values. Save the file and refresh the browser. The rest of the page's text is in `index.html`.

## Run on your computer

The easiest preview is to double-click `index.html`. Alternatively, in PowerShell, open this folder and run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://localhost:8000`. Press Ctrl+C in PowerShell to stop the server. If `python` is unavailable, try `py -m http.server 8000 --bind 127.0.0.1`.

## Let someone else see it

`localhost` only works on your own computer. To share on the same trusted Wi-Fi, run `python -m http.server 8000 --bind 0.0.0.0`, find your computer's local IPv4 address with `ipconfig`, and send `http://YOUR-LOCAL-IP:8000`. Your firewall may need to allow the connection. Stop the server with Ctrl+C when finished. Anyone who can reach the server can see the page and its address. Access from outside your home network requires separate hosting or a tunnel.
