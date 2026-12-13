# GeoGuessr Academy

Short practice games for recognizing geographic clues. Start with one skill, learn the patterns that distinguish similar places, then test yourself on unfamiliar examples.

## [Open the Academy](https://ironbar.github.io/geoguessr-academy/)

Play a short round, read the explanation after every choice, then retry any misses. Tap an option or use A–D and Enter. The guides are available before and during practice.

| Game | What to practice |
| --- | --- |
| [Signspotter](https://ironbar.github.io/geoguessr-academy/#scripts) | Identify the top script or a plausible country. Starter covers 39 signs, Advanced covers 57 and Worldwide combines all 96 across 21 scripts. |
| [Language detective](https://ironbar.github.io/geoguessr-academy/#languages) | Compare 60 examples in 20 languages. Use words and accents to distinguish related languages. |
| [Driving side](https://ironbar.github.io/geoguessr-academy/#driving) | Recall a country's rule, pick a matching country and read traffic from car lights. Explore the interactive map in the guide. |
| [Internet domains](https://ironbar.github.io/geoguessr-academy/#domains) | Learn 82 country codes and compare similar endings. |
| [Road clues](https://ironbar.github.io/geoguessr-academy/#roads) | Inspect 24 illustrated plates, bollards, road markings and traffic signs. |
| [Map skills](https://ironbar.github.io/geoguessr-academy/#geography) | Tap markers to locate countries, cities or a country sharing a border. |
| [Street View coverage](https://ironbar.github.io/geoguessr-academy/#coverage) | Distinguish substantial road networks from individual panoramas in 18 places. |
| [Streets and landscapes](https://ironbar.github.io/geoguessr-academy/#field) | Identify architecture, vegetation and terrain from written observations. |
| [Country duels](https://ironbar.github.io/geoguessr-academy/#duels) | Pick between two countries in seven pairs. Each reveal captions a photo and explains the clue. |
| [Utility poles](https://ironbar.github.io/geoguessr-academy/#poles) | Compare six real pole photographs with tap-to-zoom and illustrated feedback, including warning stripes, perforated shafts and Stobie poles. |
| [Flag pairs](https://ironbar.github.io/geoguessr-academy/#flags) | Compare stripe colours and order in 12 schematic flags. |
| [Calling codes](https://ironbar.github.io/geoguessr-academy/#phone) | Match 36 international phone prefixes to countries. |
| [Country outlines](https://ironbar.github.io/geoguessr-academy/#outlines) | Recognize 16 silhouettes derived from the map data. |
| [Sun and shadows](https://ironbar.github.io/geoguessr-academy/#sun) | Read a rotated compass and infer the hemisphere at solar noon outside the tropics. |
| [Region guessing](https://ironbar.github.io/geoguessr-academy/#regions) | Locate 12 regions in Spain, Australia and Canada. |
| [Clue combiner](https://ironbar.github.io/geoguessr-academy/#combine) | Weigh three successive observations before choosing a country. |

## Practice and retention

- [Daily training](https://ironbar.github.io/geoguessr-academy/#daily/play) mixes skills for five minutes and lets you finish the current question.
- [Review](https://ironbar.github.io/geoguessr-academy/#review/play) includes missed and scheduled items. A miss returns after two intervening questions when the round has room. Correct answers increase the interval from one day to a maximum of 60 days.
- [Progress](https://ironbar.github.io/geoguessr-academy/#progress) reports accuracy, average time and frequent mix-ups. Results live in this browser only. Add `?preview=1` before the URL fragment for a temporary session.
- [Unseen challenge](https://ironbar.github.io/geoguessr-academy/#exam) reserves 34 examples across languages, cities and domains. It tracks answers separately and retires each example after one attempt on this device.

The scenery is illustrative. Country labels are examples and the decks extend beyond official Street View coverage. [Additional resources](https://ironbar.github.io/geoguessr-academy/#resources) includes external guides and practice sites.

### Data and development

The map uses [Natural Earth](https://www.naturalearthdata.com/) public-domain 1:110m admin 0 boundaries rounded to 0.2 degrees, with selected small locations added as dots. Some territories are omitted. Driving sides were checked against [World Standards](https://www.worldstandards.eu/cars/list-of-left-driving-countries/).

The domain reference is [IANA](https://www.iana.org/domains/root/db). [Plonk It](https://www.plonkit.net/guide) provides country references for road clues and imagery. The coverage drill is a curated December 2026 snapshot, not a live coverage feed. Illustrations are schematic. The photo deck links to Wikimedia Commons with individual creator, source and license details in [Resources](https://ironbar.github.io/geoguessr-academy/#resources) and `photos.js`. Images require a connection and have text fallbacks.

For local play, clone the repository and open `index.html` alongside its JavaScript and CSS files. Run `node test.cjs` to check answer selection, feedback, retries and map coverage using a lightweight DOM stub.

## Roadmap

The first edition of every milestone is available. The content sets are curated samples.

| Milestone | Practice available |
| --- | --- |
| 0.1 · Shared practice ✓ | Choose a game from a mobile homepage. Keep Signspotter playable while extracting shared question generation, feedback and review. |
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

## Utility pole photo credits

Wikimedia Commons thumbnails, stored unchanged.

- [poles/0.jpg](https://commons.wikimedia.org/wiki/File:Nagyk%C5%91r%C3%B6s.Kassai_utca._-_panoramio.jpg) · Hungary · Nagykőrös.Kassai utca. - panoramio.jpg · Bocskai László · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0)
- [poles/1.jpg](https://commons.wikimedia.org/wiki/File:%E6%B4%B2%E7%BE%8E%E8%A1%97.jpg) · Taiwan · 洲美街.jpg · Kiyoteru Awaji · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- [poles/2.jpg](https://commons.wikimedia.org/wiki/File:Servian_-_T%C3%A9l%C3%A9phonie_02.jpg) · France · Servian - Téléphonie 02.jpg · Tylwyth Eldar · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- [poles/3.jpg](https://commons.wikimedia.org/wiki/File:Arapoticidade.jpg) · Brazil · Arapoticidade.jpg · Salomons · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [poles/4.jpg](https://commons.wikimedia.org/wiki/File:Stobie_pole_1938.jpg) · Australia · Stobie pole 1938.jpg · Doug butler · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- [poles/5.jpg](https://commons.wikimedia.org/wiki/File:%E4%BD%90%E5%A4%9A%E5%B2%AC_(24004018100).jpg) · Japan · 佐多岬 (24004018100).jpg · k n · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)
