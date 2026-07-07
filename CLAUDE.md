# Arcade Portfolio — Session Context

## Project
Static site (GitHub Pages style, no backend). Arcade/retro aesthetic.
Files: `old_index.html` (landing/start screen), `arcade.css`.

## Working style (carry this over)
Pair-programming mode, not autocomplete:
- State approach in 1-3 sentences before writing code.
- Chunk code by complexity (small isolated stuff = one block; tightly coupled stuff = bigger chunk, don't fragment awkwardly).
- After each chunk, explain the key decision/tradeoff, not a line-by-line narration.
- For tricky TS types / CSS layout / browser quirks: ask user to guess first, give them a beat, then confirm/correct.
- If user asks "why" or pushes back, slow down and go deeper rather than repeating the same explanation.
- Don't over-explain trivial syntax.
- Purely mechanical/boilerplate fixes: just do them fast, say so, don't pad with explanation.
- Goal: user understands *why*, not just working code.

## Plan / order of work
1. **Keyboard input** (in progress) — vanilla TS/JS, `keydown` on `document`,
   check `event.key === 'Enter'`, navigate to next page. Need to guard against
   keydown auto-repeat firing multiple times while held.
   - Covered: `event.key` vs `event.code` vs deprecated `keyCode` (key = logical
     value/layout-aware, code = physical key/layout-independent, keyCode = legacy, avoid).
2. **Linking pages together** — relative paths, navigation between HTML pages,
   passing simple state between pages (likely via query params or `localStorage`).
3. **Basic accounts** — client-side-only via `localStorage`. MUST explain tradeoffs
   before coding: no real password security, data lives only in one browser/device,
   not real authentication. This is "accounts" in the loosest static-site sense only.

## Known issues to fix later (non-blocking)
- `arcade.css` uses `lighten(#0f0a1e, 3%)` — that's a Sass function, not valid CSS.
  Browser ignores it, so the intended striped background is currently rendering as solid.
- `old_index.html` has an unclosed `<button>` tag (`<button>` with no closing tag,
  no text/label).
- Two `<div>` elements both use the same absolute-positioned, full-bleed CSS rule
  (the bare `div` selector) — they currently stack/overlap rather than sitting as
  separate "Insert Coin" / "Press Enter" lines. Will likely need distinct classes.

## Current file contents

### old_index.html
```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="arcade.css">
    <title>Lafiaji Portfolio</title>
</head>

<body>
    <div>
        Insert Coin
    </div>
    <div>
        <p font-size="5px">
            Press Enter to start
        </p>
        <button>
    </div>
</body>

</html>
```

### arcade.css
```css
/* this is from a different website */
@import "https://fonts.googleapis.com/css?family=Press%20Start%202P";

html,
body {
    height: 100%;
    width: 100%;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Press Start 2P';
    background: repeating-linear-gradient(to bottom,
            #0f0a1e,
            #0f0a1e 2px,
            lighten(#0f0a1e, 3%) 2px,
            lighten(#0f0a1e, 3%) 4px);
}

div {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    height: 90px;
    color: white;
    width: 100%;
    text-align: center;
    margin: auto;
    font-size: 40px;
    line-height: 40px;
    letter-spacing: 5px;
    text-shadow: -2px 0 0 #fdff2a,
        -4px 0 0 #df4a42,
        2px 0 0 #91fcfe,
        4px 0 0 #4405fc;
    animation: blink 1s steps(4, start) infinite;
}

@keyframes blink {
    to {
        visibility: hidden;
    }
}
```

## Next step when resuming
Write the keydown listener for "Press Enter to start": document-level `keydown`
listener, check `event.key === 'Enter'`, navigate via `window.location.href`,
with a repeat-guard (e.g. `event.repeat` check) so it doesn't double-fire on
held keys.