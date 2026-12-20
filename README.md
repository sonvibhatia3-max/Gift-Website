# Our Story — Birthday + Love Story Website (Enhanced)

A 23-page scrapbook website combining the two supplied Canva presentations.

## New interactive upgrades
- Envelope-style welcome screen with an "Unfold your surprise" button.
- Animated 3D-inspired page transitions.
- Per-page music with a smooth crossfade between tracks.
- Birthday cake surprise on page 16: open the wish card and blow out the candles.
- Secret final letter on page 23.
- Personalize each page's heading and add a message overlay.
- Keyboard and on-screen page navigation, progress indicator and responsive layout.

## Add music
Put 23 audio files in `assets/music/` named exactly:
`page-01.mp3`, `page-02.mp3`, ... `page-23.mp3`.

Use audio you own or are licensed to use. The visitor must tap Music once before playback; this is required by most browsers. Crossfade is approximately 0.9 seconds.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Use Live Server, or open `index.html` in a modern browser.
4. Add music files to `assets/music/`.

## Personalize
- Tap **Personalize** to edit the visible page title and message.
- On page 16, tap **Make a birthday wish** to open the cake interaction.
- On page 23, tap **Open your little letter** to reveal the final note.
- The editor saves locally in the current browser. To publish your custom text for everyone, edit `js/pages.js` or customize the final letter text in `index.html`.

## Artwork
The original Canva slides are preserved as page images under `assets/pages/`. The interaction buttons are HTML overlays; original text baked into those images is not directly editable.


## Personalization and story flow
This edition is personalized for **Sahil**. The sequence is: birthday cover → love-story memories → birthday letter and celebration → final wishes. Short chapter captions make the move from the memories back into the birthday celebration feel intentional.


### Added animations
- Floating hearts and subtle twinkling lights in the background.
- Animated opening card, gentle page reveals, and floating name ribbon.
- Letter pop-in and a gently bouncing birthday cake.
- Confetti burst when the birthday candles are blown out.
- Animations respect the visitor's reduced-motion accessibility setting.

### Story flow update
The 23 pages now follow a deliberate sequence: birthday opening, the relationship scrapbook, a clear return to Sahil’s birthday, celebration and wishes, then a warm closing. Each page has its own connecting line so the captions read like one continuous story.
