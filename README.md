# Do You Miss Me? 💌

A playful, single-page interactive web experience where a shy "No" button dodges the user's cursor or finger across the entire screen, while "Yes" leads to a warm, animated celebration message. Built as a lightweight, dependency-free HTML/CSS/JS mini-app — perfect as a fun surprise, a Valentine's gesture, or a small UI/animation showcase.

## Features

- **Runaway "No" button** — flees from the pointer/touch before it can ever be pressed, roaming freely across the full viewport.
- **Progressive reactions** — button label and expression (🙁 → 😟 → 😢 → 😄) change the more it's chased.
- **Smooth, physics-friendly motion** — `ease-out` transitions with subtle scale feedback for a polished, natural feel.
- **Full mobile support** — touch-optimized (`touch-action`, `visualViewport` awareness, safe-area insets for notched devices), with the button always clamped inside the visible screen.
- **Celebration animation** — clicking "Yes" reveals an animated message with a soft falling-hearts effect.
- **Zero dependencies** — pure HTML, CSS, and vanilla JavaScript in a single file. The only external resource is a Google Fonts stylesheet (Quicksand).

## Getting Started

No build steps or installation required.

1. Download `do-you-miss-me.html`.
2. Open it directly in any modern browser (double-click, or drag into a browser window).

To host it online, upload the file to any static hosting service (GitHub Pages, Netlify, Vercel, or a plain web server) — it works as-is.

## Project Structure

```
do-you-miss-me.html   # Self-contained file — markup, styles, and logic
```

## How It Works

- The **question and both buttons** start centered on screen in a simple, aligned row.
- The **No button** stays in normal document flow until the first interaction. On the first hover/touch, it switches to free-roam mode, snapping seamlessly to its current screen position before animating to a new random spot — so there's no visual jump.
- Position updates are **clamped to the live viewport size** (recalculated on resize, orientation change, and mobile keyboard/viewport shifts) so the button never moves off-screen.
- All interaction paths — `pointerenter`, `pointerdown`, `mouseenter`, `mousemove`, `touchstart`, `touchmove`, and `click` — are handled so the button relocates before any of them can register a "press."
- The **Yes button** triggers a celebration state: the question/buttons hide, and an animated message with falling hearts fades in.

## Customization

All content and styling live in the single HTML file, making it easy to adapt:

| What                              | Where                                                                |
| --------------------------------- | -------------------------------------------------------------------- |
| Question text                     | `<p id="question">`                                                  |
| Button labels / escalation stages | `texts` array in the `<script>` section                              |
| Button expressions                | `icons` array in the `<script>` section                              |
| Celebration message               | `#celebrate .title` / `.subtitle` in the markup                      |
| Colors                            | Hex values in the `<style>` block (`#d4537e`, `#f4c0d1`, etc.)       |
| Fonts                             | Google Fonts `<link>` in `<head>` and the `font-family` declarations |
| Animation speed/easing            | `transition` properties on `#noBtn`                                  |

## Browser Support

Works in all modern evergreen browsers (Chrome, Safari, Firefox, Edge) on both desktop and mobile. Uses standard, well-supported Web APIs (`Pointer Events`, `visualViewport`, CSS `env()` for safe areas) with graceful fallbacks where relevant.

## License

Free to use, modify, and share for personal or commercial projects.
