# Mini Cricket Akinator 🏏

A browser-based Indian cricket player guessing game. Think of an Indian international cricketer and answer a series of adaptive yes/no questions while Cricket Mind tries to guess the player.

## Play online

The live game is published on GitHub Pages at:

**https://fire-beast.github.io/Mini-Cricket-Akinator/**

## Features

- Responsive interface for desktop and mobile
- Adaptive questions that choose the most useful available split
- Unknown player facts are not treated as false answers
- Yes, No, and Not sure answers
- Previous-question navigation
- Alternative guesses when the first guess is wrong
- No account, backend, build step, or API key required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

The app is built with plain HTML, CSS, and JavaScript, so there are no dependencies to install.

## Project structure

- `index.html` — app structure and accessible controls
- `styles.css` — responsive styling and animations
- `app.js` — player data, adaptive question selection, and game state
- `akinator_main.cpp` — original console version retained for reference

## Notes

The player pool is a curated set of Indian international cricketers, including men and women, past and present. It is not exhaustive and is not connected to a live squad or statistics API. Some historical franchise and career attributes are manually curated and should be periodically reviewed.

## Deployment with GitHub Pages

In the repository, open **Settings → Pages** and select **Deploy from a branch**, then choose **main** and **/(root)**. Save. GitHub Pages serves the root `index.html` as the site entry point. See the [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

---

Built by [fire-beast](https://github.com/fire-beast).
