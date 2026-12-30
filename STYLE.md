# BAMS style (approved by the owner on 2026-12-29)

Reference: the landing page and its sign-in card (last block of `src/v8.js`). Use this for every design change inside the app.

## Colours
| Use | Value |
|---|---|
| Main green (buttons, links, small labels) | `#1d7a57`, hover `#166346` |
| Name BAMS | `#12513b` |
| Titles | `#14241d` |
| Text | `#33463f`, softer `#4d605a`, quiet `#5b6c66` |
| Page | `#ffffff`, tinted area `#f6faf8` |
| Lines | `#e6eeea` |
| Hover strip | green at 13%, fading out at both ends |

## Type
- One font everywhere (`var(--font)`). No second font, no all caps.
- Titles: weight 600, letter-spacing -0.02em, line height 1.06 to 1.2.
- Text: 17px or more, line height 1.55.
- Big screens: sizes follow the window with `clamp()`.

## Shapes and space
- Buttons: full pill, 50 to 58px high. One green button per area, the other is outlined.
- Cards: white, 28px corners, 48px inside space, soft green shadow `0 32px 80px rgba(18,81,59,.2)`, no border.
- Everything starts on the same left line.
- Lists: big title left, explanation right, thin lines between. No boxes.

## Motion
- Fades of .3 to .5s, `cubic-bezier(.2,.7,.2,1)`. Popups rise 16px. Nothing moves by itself.
- Behind a popup: light green tint with a 14px blur, never dark grey.
- Respect `prefers-reduced-motion`.

## Never
- Icons or logos as decoration, boxes inside boxes, extra colours, filler text.
- Red and green for right and wrong answers stay as they are.
- Hover must not hide anything on phones: show it all there.

## Colours and light (owner, 30 December 2026)

These replace the older page colours above for the app.

- Light: page `#e5ebe7`, cards `#f1f4f2`. Never pure white over a whole screen: it hurt his eyes.
- Dark: background stays `#101513`. Labels, links and the logo are sage `#a9c5b5`, main buttons `#28694f`. No mint or neon green.
- The green shade is one layer (`#amb9`, end of `src/v9.js`) behind the top line and the page. It drifts very slowly (27 to 38 s), stops during a question or a popup, and fades out as you read a lesson. Do not paint a second shade on a page.
- Results are shown as a plain number, no circle around it.
