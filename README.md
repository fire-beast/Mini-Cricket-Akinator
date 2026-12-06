# Mini Cricket Akinator 🏏

A free, browser-based guessing game focused on a small shortlist of famous, active Indian international cricketers.

## Play online

https://fire-beast.github.io/Mini-Cricket-Akinator/

## Scope

- Small curated shortlist rather than a broad historical database
- Includes well-known active men's and women's Indian senior internationals
- Excludes players who have retired from international cricket, including Dinesh Karthik
- Excludes retired legends, domestic-only players and obscure historical names
- Handcrafted cricket questions about role, batting hand, bowling style, domestic state, captaincy, IPL and debut era
- Unknown facts are not silently treated as No
- Yes / No / Not sure answers, back navigation and a few alternative guesses
- No external API calls during gameplay

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

## Project structure

- `index.html` — app structure
- `styles.css` — responsive styling
- `players.js` — compact curated player knowledge base
- `app.js` — question selection and game state
- `akinator_main.cpp` — original console version

## Data notes

This is a manually curated shortlist, not a live squad feed. "Active" means not known to have retired from international cricket entirely; a player may have retired from one format while remaining active in another. Squad selection and player availability can change, so review the shortlist periodically. Player facts are explicit and should be verified before adding new names.

