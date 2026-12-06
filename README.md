# Mini Cricket Akinator 🏏

A free, browser-based guessing game. Think of an Indian international cricketer and let Cricket Mind narrow the player down through adaptive questions.

## Play online

**https://fire-beast.github.io/Mini-Cricket-Akinator/**

## Free by design

- No paid APIs, API keys, subscriptions, accounts, or in-game purchases
- No backend or database hosting bill
- Runs locally in the browser with plain HTML, CSS, and JavaScript
- Hosted free with GitHub Pages (subject to GitHub's published usage policies)
- Google Fonts are optional visual polish; the game itself does not depend on them

## Game features

- 166 curated Indian men's and women's international player profiles across generations
- Role, batting hand, primary bowling style, wicketkeeping, opening, captaincy, debut era, IPL and WPL franchise questions, plus playful cricket meme clues
- Adaptive question selection that splits the remaining candidate pool
- Candidate filtering with a tolerance margin, so one inconsistent answer or imperfect database fact does not immediately eliminate the correct player
- Final guesses are ranked from all known answers; the game avoids the old first-player-in-the-list tie bias
- Unknown facts remain possible candidates; they are never silently treated as a "No"
- Yes / No / Not sure answers, previous-question navigation, and alternate guesses
- No external API calls during gameplay

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

No build step or package installation is required.

## Project structure

- `index.html` — app structure
- `styles.css` — responsive styling
- `players.js` — curated player knowledge base
- `app.js` — adaptive question engine and game state
- `akinator_main.cpp` — original console version

## Data quality and limitations

The database is a manually curated starter knowledge base, not a complete official register or a live squad feed. It includes well-known men's and women's internationals from different eras. Franchise affiliations are recorded for players where populated; other values remain unknown. Debut-era values are approximate decade groupings and are intentionally left unset when uncertain. The database should be reviewed periodically and expanded as new players and career records are verified.

The game asks about primary playing roles and styles rather than every occasional skill. For example, a batter who bowls part-time is not automatically classified as a specialist bowler. Career descriptions and franchise history can vary by format and season. Unknown franchise history is retained as unknown rather than interpreted as no appearance.

## Sources and further verification

Use official and established cricket references when reviewing or adding records:

- [BCCI — Team India](https://www.bcci.tv/)
- [ESPNcricinfo — Player profiles](https://www.espncricinfo.com/cricketers)
- [Cricbuzz — Cricket profiles](https://www.cricbuzz.com/profiles)
- [IPL — Teams and player information](https://www.iplt20.com/)
- [Women's Premier League](https://www.wplt20.com/)

These are reference destinations for future verification; the current local dataset is not automatically synced to those sites.

## Contributing

When adding a player, prefer verified facts and leave uncertain attributes unknown. Do not enter a guessed franchise, captaincy record, batting hand, or bowling style just to fill a field.

---

Built by [fire-beast](https://github.com/fire-beast).
