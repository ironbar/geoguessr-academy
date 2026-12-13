# GeoGuessr Academy

Short practice games for recognizing geographic clues. Start with one skill, learn the patterns that distinguish similar places, then test yourself on unfamiliar examples.

## Play Signspotter

[Open the game](https://ironbar.github.io/geoguessr-academy/) or download `index.html` and open it in a browser. The game runs entirely on the device, with no build or account required.

Choose **Starter**, **Worldwide**, or **Harder clues**. Each round has ten illustrated signs. Identify the top line’s script or choose a plausible country. Tap an answer or press A–D, read the recognition tip, then press Enter to continue. At the end, retry any misses. The field guide groups examples by script.

The current deck has 96 examples across 21 scripts. Country labels are examples, and the deck extends beyond official Street View coverage. The illustrated backgrounds carry no location clues.

## Roadmap

Only Signspotter is implemented. The milestones below describe proposed work.

| Milestone | What players will be able to do |
| --- | --- |
| 0.1 · Shared practice | Choose a game from a mobile homepage. Keep Signspotter playable while extracting shared question generation, feedback and review. |
| 0.2 · Everyday clues | Recognize languages from distinctive letters and common words, match internet domains to countries and identify driving sides. |
| 0.3 · Roads | Compare license plates, roadside bollards and road markings using original illustrations. |
| 0.4 · Adaptive review | Revisit mistakes after intervening questions and across days. Track accuracy, response time and frequently confused countries locally. |
| 0.5 · Geography | Locate countries, neighbors and cities on a map. Practice Street View coverage separately from geography. |
| 0.6 · Streets and landscapes | Recognize utility poles, traffic signs, architecture, vegetation and terrain. |
| 0.7 · Country duels | Compare commonly confused pairs such as Australia and New Zealand. Reveal the distinguishing clues on licensed photographs after each guess. |
| 1.0 · Daily practice | Start a five-minute mixed session and measure progress on examples held out from training. |

## Design principles

- Store each clue with its examples, exceptions, sources and usage rights so games and the field guide can share it.
- Prefer nearby countries and similar-looking scripts. Exclude plausible alternatives before ranking wrong answers. Test for four distinct countries and one defensible answer.
- Explain what to look for after a miss. For example, compare Thai ทาง with Lao ທາງ side by side.
- Increase difficulty by removing hints, switching to free recall or asking for a map location. Keep speed and accuracy separate.
- Vary examples and reserve unseen locations for evaluation. Keep imagery-specific clues separate so they can be updated when coverage changes.

## Hosting

GitHub Pages serves `index.html` from the root of `main`. No build step is needed. Keep asset paths relative to the project directory.

Independent training project. Unaffiliated with GeoGuessr.
