# Book Cricket — CLAUDE.md

## What this project is
A solo browser cricket game. HTML5 static site deployed on Netlify. No backend, no framework, no build step.

## File structure
```
book-cricket/
├── index.html   — all 10 screens as divs + 2 modals
├── style.css    — design system + all component styles
├── game.js      — all game logic, state, rendering
└── PRD.md       — full product requirements (source of truth)
```
**Never add files or subdirectories.** Everything stays in these three files.

## Tech rules
- Vanilla HTML/CSS/JS only. No frameworks, no npm, no build tools.
- `'use strict';` at top of game.js.
- All state lives in the `gameState` object in game.js. No localStorage. No globals beyond what is declared at the top of game.js.
- Refresh = restart. This is intentional per PRD.

## Screen system
- Screens are `<div class="screen">` elements in index.html.
- Only one screen is visible at a time: the active one has class `active`.
- Use `showScreen(id)` to navigate. Never show/hide screens directly.
- Screen IDs: `screen-home`, `screen-format`, `screen-team`, `screen-opposition`, `screen-toss`, `screen-batting`, `screen-innings-break`, `screen-computer`, `screen-result`.
- Modals (How to Play, Quit Confirmation) are separate overlays. Use `showModal(id)` / `hideModal(id)`.

## Design system
All colour tokens are CSS variables defined in `:root` in style.css. Always use variables, never hard-code hex values in CSS rules.

| Variable | Value | Use |
|---|---|---|
| `--bg-primary` | `#0f1923` | Page background |
| `--bg-secondary` | `#111e2a` | Cards, scorecard header |
| `--bg-tertiary` | `#1a2530` | Ball ticker, batter rows |
| `--accent` | `#00d4aa` | CTAs, active states, not-out scores |
| `--accent-dark` | `#003328` | Text on teal buttons |
| `--wicket-red` | `#ff6060` | Wicket outcomes |
| `--six-lime` | `#aadd00` | Six dot |
| `--wide-amber` | `#e8923a` | Wide, chase target text |
| `--text-primary` | `#ffffff` | All primary text |
| `--text-secondary` | `#8a9baa` | Labels, subtitles |
| `--text-muted` | `#5a7a8a` | Inactive states |
| `--border` | `#2a3540` | All dividers and card borders |

Typography: system sans-serif only. Max font size 36px, max weight 500. Min font size 11px.
Layout: mobile-first, max-width 480px centred, 16px horizontal padding, all tap targets min 44px height.

## Scoring engine (Section 2 of PRD)
```js
const pageNumber = Math.floor(Math.random() * 999) + 1;
const lastDigit = pageNumber % 10;
// 0 = wicket, 9 = wide, 1-8 = runs
```
- Odd runs (1,3,5,7) → batters swap
- Even runs (2,4,6,8) → batters stay
- Wide → +1 extra, no ball count, no swap, re-bowl
- Wicket → new batter in at striker end, non-striker stays
- End of over → always swap regardless of runs on last ball

## Key implementation invariants
- Never end innings mid-wide. Resolve wide first, then check end conditions.
- `legalBalls` increments only on legal deliveries (not wides).
- Over display: `Math.floor(legalBalls / 6)`.`legalBalls % 6` — e.g. 3.4
- Second innings: end immediately when target is reached, even mid-over.
- Track `currentStrikerIndex` and `currentNonStrikerIndex` at all times in InningsObject.

## Session plan
| Session | Status | Scope |
|---|---|---|
| 1 | ✅ Done | Scaffold — index.html, style.css, game.js, CLAUDE.md |
| 2 | Pending | Home + Format screen — HTML/CSS only |
| 3 | Pending | Team selection — 10 team cards, store in gameState |
| 4 | Pending | Toss screen — coin flip animation, 50/50 computer logic |
| 5 | Pending | Core game engine — scoring logic, gameState innings object |
| 6 | Pending | Batting innings screen — Flip Page, scorecard, ball ticker |
| 7 | Pending | Computer innings — auto play, 2x speed, Simulate |
| 8 | Pending | Result + scorecard — full scorecard, Play Again, New Game |
| 9 | Pending | Polish + deploy — quit modal, How to Play, Netlify |

## Do not build in v1
Super Over, multiplayer, user accounts, leaderboard, sound, custom teams, light mode, localStorage persistence, share scorecard, achievements.
