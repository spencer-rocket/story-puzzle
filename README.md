# Story Puzzle · 故事拼图

A bilingual Chinese reading and inference practice web app for iPad and desktop.

## Play

Open the GitHub Pages site from the repository's deployment link. Choose a story, read the text, explore the illustrations or element network, and submit clues. Progress is stored locally in the browser.

## Source

The editable browser source, illustrations, build script and tests are in `source.zip`. Extract the archive, then run `python3 build.py` and `node tests/story.test.cjs` from the extracted directory. The build creates `StoryPuzzle.html`; copy it to `index.html` to publish an updated version.

The hosted edition uses offline clue matching. Optional local or online model integration requires the separate server and configuration and is not enabled on GitHub Pages.

## Install on iPad

Open the published site in Safari, tap Share, then Add to Home Screen. The app uses the included book-and-puzzle icon. After the first successful load, the hosted standalone edition can be used offline.
