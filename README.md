# Cricket Mind 🏏

A browser-based cricket guessing game that tries to identify the Indian international cricketer you're thinking of through cricket-specific questions.

**Play:** https://fire-beast.github.io/Mini-Cricket-Akinator/

## About the project

Cricket Mind is a modern web version of a cricket Akinator-style guessing game. It uses a deliberately curated shortlist and a question engine that narrows down possible players using attributes such as:

- International debut decade
- Batting hand and primary playing role
- Age group
- Bowling type
- India captaincy and selected career milestones
- Domestic cricket background

The goal is to ask useful questions, not simply guess from a large list. If the available clues cannot distinguish the remaining candidates, the game should ask for more information rather than make an arbitrary guess.

## Player database

The game currently uses a compact, manually maintained shortlist of 42 well-known Indian senior international cricketers.

- Includes men's and women's players.
- Excludes retired international players, including Dinesh Karthik.
- Excludes domestic-only players and historical legends.
- Player attributes are stored locally in the file players-active-42.js.
- The list is curated data, not a live team or squad feed.

A player may have retired from one format while continuing to play another. The shortlist's active-player scope should therefore be reviewed periodically. Player availability and career status can change.

## How the guessing engine works

The browser loads the player profiles and question logic locally. Each answer filters the remaining candidates against the corresponding profile attribute. Questions are selected based on how well they divide the current candidate pool, with selected high-signal career clues receiving additional weight.

The game supports:

- Yes, No, and Not sure answers
- Back navigation to revisit the previous question
- A small set of alternative guesses
- A warning when an answer conflicts with every remaining profile
- A no-confident-match outcome instead of silently selecting an arbitrary player

The quality of a prediction depends on the completeness and accuracy of the player data. The project does not claim perfect predictions.

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open index.html in a modern web browser.

The app uses plain HTML, CSS and JavaScript. It does not require a backend or make external API calls during gameplay.

## Project structure

| File | Purpose |
|---|---|
| index.html | Page structure and script loading |
| styles.css | Layout, responsive styling and visual design |
| players-active-42.js | Curated player profiles and attributes |
| app-active-42.js | Question bank, candidate filtering and game flow |
| README.md | Project documentation |

## Updating the player data

When adding or editing a profile:

1. Keep the shortlist focused on famous, active Indian senior internationals.
2. Verify the player's international debut using their first senior international appearance for India in any format.
3. Use consistent definitions for age, primary role, batting hand and bowling type.
4. Do not guess unknown attributes. Unknown data should not be treated as a confirmed No.
5. Test the profile through the question engine before publishing.

The question wording and profile fields must use the same definitions. For example, a question about international debut decade must not use a player's IPL debut or domestic debut.

## Original C++ version

The original console-game source, akinator_main.cpp, has been removed from the current repository files as requested. Its previous committed version remains available in the repository's Git history and can be restored from the commit history if needed.

## Credits

Created by [fire-beast](https://github.com/fire-beast).

Built for cricket fans, with a focus on a small and carefully maintained Indian international player pool.
