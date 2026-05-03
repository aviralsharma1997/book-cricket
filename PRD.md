# BOOK CRICKET
## Browser Game — v1 Product Requirements Document

Solo Browser Game · Guest-First · HTML5 + Netlify · May 2025

| Field | Detail |
|---|---|
| Product | Book Cricket — Browser Game v1 |
| Platform | Browser (HTML5, static hosting on Netlify) |
| Game type | Solo player vs computer |
| Auth | Guest play only — no login in v1 |
| Tech builder | Non-developer using Claude Code + Cursor |
| Deployment | Netlify (static, no backend) |
| Status | v1 Scope — ready for engineering |

---

# 0. Builder Setup — Claude Code on Netlify

This product is being built by a non-developer using Claude Code (CLI) and Cursor, deployed to Netlify.

## 0.1 What you are building
- A single-page HTML5 browser game. No backend. No database. No user accounts in v1.
- All game logic runs client-side in JavaScript.
- One HTML file, one CSS file, one JS file is sufficient for v1. No framework required.
- Deployed as a static site on Netlify — drag-and-drop or GitHub-connected auto-deploy.

## 0.2 Recommended session structure

| Session | Goal |
|---|---|
| 1 | Project scaffold — index.html, style.css, game.js. Dark theme (#0f1923 bg, #00d4aa accent). Responsive, max-width 480px centred. |
| 2 | Home + Format screen — HTML/CSS only, no JS logic yet |
| 3 | Team selection — 10 team cards, store in gameState JS object |
| 4 | Toss screen — CSS coin flip animation, computer 50/50 random decision |
| 5 | Core game engine — scoring logic, gameState innings object, no UI yet |
| 6 | Batting innings screen — Flip Page button, scorecard header, ball ticker, outcome display, flavour lines, batter swap logic |
| 7 | Computer innings — auto ball-by-ball at 1s, 2x speed toggle, Simulate button, chase context |
| 8 | Result + scorecard — full scorecard both innings, not-out highlighting, Play Again and New Game |
| 9 | Polish + deploy — quit confirmation modal, How to Play modal, responsive fixes, Netlify deploy |

---

# 1. Product Overview

## 1.1 What is Book Cricket?
Book Cricket is a beloved Indian schoolyard game where players flip open any page of a book at random. The last digit of the page number determines the cricket outcome — zero means you are out, nine is a wide, and digits one through eight score runs at face value.

## 1.2 Product vision
Bring the joy of Book Cricket to the browser — a fast, frictionless solo game with enough structure (team selection, formats, toss, innings) to feel like real cricket, light enough to finish in under 8 minutes. No login required. No downloads. Pick your team and bat.

## 1.3 North star
A frictionless, nostalgia-first solo cricket game that any Indian can pick up in 30 seconds, finish in under 8 minutes, and want to replay immediately.

---

# 2. Scoring Engine

## 2.1 Core mechanic
Every ball delivery is resolved by generating a random page number and reading its last digit:

const pageNumber = Math.floor(Math.random() * 999) + 1;
const lastDigit = pageNumber % 10;

| Digit | Outcome | Rule |
|---|---|---|
| 0 | WICKET | Batter out. Next batter in. Innings ends if last wicket. |
| 1 | 1 Run | Batters swap ends (odd runs). |
| 2 | 2 Runs | Batters stay (even runs). |
| 3 | 3 Runs | Batters swap ends (odd runs). |
| 4 | Boundary — Four! | Batters stay (even runs). |
| 5 | 5 Runs | Batters swap ends (odd runs). |
| 6 | Six! | Batters stay (even runs). |
| 7 | 7 Runs | Batters swap ends (odd runs). |
| 8 | 8 Runs | Batters stay (even runs). |
| 9 | Wide — extra ball! | +1 extra run. Ball not counted. Auto re-bowl after ~1s. No batter swap. |

## 2.2 Batter swap logic (non-striker rule)
- Odd runs (1, 3, 5, 7) → batters swap. Non-striker becomes striker for next ball.
- Even runs (2, 4, 6, 8) → batters stay. Same striker faces next ball.
- Wicket (0) → new batter comes in at striker's end. Non-striker stays.
- Wide (9) → no swap. Same striker faces the re-bowl.
- End of over → batters always swap regardless of runs on last ball.
- Track two indices at all times: currentStrikerIndex and currentNonStrikerIndex.

## 2.3 Innings end conditions
- All overs completed (legal balls = maxOvers x 6) — even if wickets remain.
- All wickets fallen (wickets = maxWickets for the format) — even if overs remain.
- Target reached (second innings only) — ends immediately, even mid-over.
- Never end innings mid-wide. Resolve the wide fully, then check end conditions.

## 2.4 Over and ball display
- Format: [completed overs].[balls in current over] e.g. 3.4 means 4 balls into the 4th over.
- Ball count increments on legal deliveries only (not wides).
- Over completes at 6 legal balls.
- Wide shown in ball ticker as Wd in amber. Does not increment the ball count.

---

# 3. Game Formats

| Format | Overs | Wickets | Max balls | Est. play time |
|---|---|---|---|---|
| Quick Match | 2 | 3 | 12 | ~3 minutes |
| 5 Over Bash | 5 | 5 | 30 | ~6 minutes |
| 10 Over Clash | 10 | 10 | 60 | ~10 minutes |
| T20 | 20 | 10 | 120 | ~18 minutes |

---

# 4. Teams and Player Roster

## 4.1 Team list

| City | Team name | Real IPL team | Colours | Badge |
|---|---|---|---|---|
| Mumbai | Mumbai Marauders | Mumbai Indians | Blue / Gold | Wave 🌊 |
| Chennai | Chennai Cyclones | Chennai Super Kings | Yellow / Red | Spiral 🌀 |
| Delhi | Delhi Dynamos | Delhi Capitals | Navy / Red | Lightning ⚡ |
| Bangalore | Bangalore Blazers | RCB | Red / Black | Flame 🔥 |
| Kolkata | Kolkata Kings | KKR | Purple / Gold | Crown 👑 |
| Hyderabad | Hyderabad Hawks | SRH | Orange / Black | Hawk 🦅 |
| Amritsar | Amritsar Arrows | Punjab Kings | Gold / Blue | Sword ⚔️ |
| Jaipur | Jaipur Strikers | Rajasthan Royals | Pink / Gold | Rose 🌹 |
| Lucknow | Lucknow Lions | LSG | Saffron / White | Lion 🦁 |
| Ahmedabad | Ahmedabad Titans | Gujarat Titans | Navy / Green | Gear ⚙️ |

## 4.2 Player roster

### Mumbai Marauders
1. Rohan Sharma ★ (inspired by Rohit Sharma)
2. Surya Kumar Yadav ★ (inspired by Surya Kumar Yadav)
3. Hardik Pandya ★ (inspired by Hardik Pandya)
4. Jasprit Bumra ★ (inspired by Jasprit Bumrah)
5. Tilak Varma (inspired by Tilak Varma)
6. Quinton De Kock (inspired by Quinton de Kock)
7. Trent Boult (inspired by Trent Boult)
8. Shardul Thakur (inspired by Shardul Thakur)
9. Deepak Chauhan (inspired by Deepak Chahar)
10. Will Jacks (inspired by Will Jacks)
11. Sherfane Rutherford (inspired by Sherfane Rutherford)

### Chennai Cyclones
1. Mahesh Dhoni ★ (inspired by MS Dhoni)
2. Ruturaj Gaikwad ★ (inspired by Ruturaj Gaikwad)
3. Sanju Samson ★ (inspired by Sanju Samson)
4. Shivam Dube (inspired by Shivam Dube)
5. Dewald Brevis (inspired by Dewald Brevis)
6. Sarfaraz Khan (inspired by Sarfaraz Khan)
7. Ravindra Jadeja ★ (inspired by Ravindra Jadeja)
8. Rahul Chahar (inspired by Rahul Chahar)
9. Khaleel Ahmed (inspired by Khaleel Ahmed)
10. Noor Ahmad (inspired by Noor Ahmad)
11. Anshul Kamboj (inspired by Anshul Kamboj)

### Delhi Dynamos
1. KL Rahul ★ (inspired by KL Rahul)
2. Axar Patel ★ (inspired by Axar Patel)
3. Kuldeep Yadav ★ (inspired by Kuldeep Yadav)
4. Karun Nair (inspired by Karun Nair)
5. Mitchell Starc (inspired by Mitchell Starc)
6. David Miller (inspired by David Miller)
7. Prithvi Shaw (inspired by Prithvi Shaw)
8. Nitish Rana (inspired by Nitish Rana)
9. Tristan Stubbs (inspired by Tristan Stubbs)
10. T. Natarajan (inspired by T. Natarajan)
11. Mukesh Kumar (inspired by Mukesh Kumar)

### Bangalore Blazers
1. Vikram Kohli ★ (inspired by Virat Kohli)
2. Rajat Patidar ★ (inspired by Rajat Patidar)
3. Phil Salt ★ (inspired by Phil Salt)
4. Bhuvaneshwar Kumar ★ (inspired by Bhuvneshwar Kumar)
5. Krunal Pandya (inspired by Krunal Pandya)
6. Tim David (inspired by Tim David)
7. Venkatesh Iyer (inspired by Venkatesh Iyer)
8. Devdutt Padikkal (inspired by Devdutt Padikkal)
9. Josh Hazlewood (inspired by Josh Hazlewood)
10. Jacob Bethell (inspired by Jacob Bethell)
11. Yash Dayal (inspired by Yash Dayal)

### Kolkata Kings
1. Sunil Narine ★ (inspired by Sunil Narine)
2. Rinku Singh ★ (inspired by Rinku Singh)
3. Cameron Green ★ (inspired by Cameron Green)
4. Varun Chakravarthy ★ (inspired by Varun Chakaravarthy)
5. Ajinkya Rahane (inspired by Ajinkya Rahane)
6. Rovman Powell (inspired by Rovman Powell)
7. Matheesha Pathirana (inspired by Matheesha Pathirana)
8. Manish Pandey (inspired by Manish Pandey)
9. Rahul Tripathi (inspired by Rahul Tripathi)
10. Rachin Ravindra (inspired by Rachin Ravindra)
11. Kartik Tyagi (inspired by Kartik Tyagi)

### Hyderabad Hawks
1. Travis Head ★ (inspired by Travis Head)
2. Abhishek Sharma ★ (inspired by Abhishek Sharma)
3. Heinrich Klaasen ★ (inspired by Heinrich Klaasen)
4. Pat Cummins ★ (inspired by Pat Cummins)
5. Ishan Kishan ★ (inspired by Ishan Kishan)
6. Nitish Kumar Reddy (inspired by Nitish Kumar Reddy)
7. Liam Livingstone (inspired by Liam Livingstone)
8. Harshal Patel (inspired by Harshal Patel)
9. Kamindu Mendis (inspired by Kamindu Mendis)
10. Dilshan Madushanka (inspired by Dilshan Madushanka)
11. Zeeshan Ansari (inspired by Zeeshan Ansari)

### Amritsar Arrows
1. Shreyas Iyer ★ (inspired by Shreyas Iyer)
2. Arshdeep Singh ★ (inspired by Arshdeep Singh)
3. Yuzvendra Chahal ★ (inspired by Yuzvendra Chahal)
4. Marcus Stoinis (inspired by Marcus Stoinis)
5. Harpreet Brar (inspired by Harpreet Brar)
6. Prabhsimran Singh (inspired by Prabhsimran Singh)
7. Shashank Singh (inspired by Shashank Singh)
8. Marco Jansen (inspired by Marco Jansen)
9. Lockie Ferguson (inspired by Lockie Ferguson)
10. Priyansh Arya (inspired by Priyansh Arya)
11. Nehal Wadhera (inspired by Nehal Wadhera)

### Jaipur Strikers
1. Yashasvi Jaiswal ★ (inspired by Yashasvi Jaiswal)
2. Ravindra Jadeja ★ (inspired by Ravindra Jadeja)
3. Riyan Parag ★ (inspired by Riyan Parag)
4. Jofra Archer (inspired by Jofra Archer)
5. Ravi Bishnoi (inspired by Ravi Bishnoi)
6. Shimron Hetmyer (inspired by Shimron Hetmyer)
7. Dhruv Jurel (inspired by Dhruv Jurel)
8. Tushar Deshpande (inspired by Tushar Deshpande)
9. Vaibhav Sooryavanshi (inspired by Vaibhav Sooryavanshi)
10. Sandeep Sharma (inspired by Sandeep Sharma)
11. Nandre Burger (inspired by Nandre Burger)

### Lucknow Lions
1. Rishabh Pant ★ (inspired by Rishabh Pant)
2. Nicholas Pooran ★ (inspired by Nicholas Pooran)
3. Mohammed Shami ★ (inspired by Mohammed Shami)
4. Aiden Markram ★ (inspired by Aiden Markram)
5. Mitchell Marsh (inspired by Mitchell Marsh)
6. Mayank Yadav (inspired by Mayank Yadav)
7. Avesh Khan (inspired by Avesh Khan)
8. Ayush Badoni (inspired by Ayush Badoni)
9. Anrich Nortje (inspired by Anrich Nortje)
10. Abdul Samad (inspired by Abdul Samad)
11. Arjun Tendulkar (inspired by Arjun Tendulkar)

### Ahmedabad Titans
1. Shubman Gill ★ (inspired by Shubman Gill)
2. Rashid Khan ★ (inspired by Rashid Khan)
3. Jos Buttler ★ (inspired by Jos Buttler)
4. Mohammed Siraj ★ (inspired by Mohammed Siraj)
5. Sai Sudharsan (inspired by Sai Sudharsan)
6. Kagiso Rabada (inspired by Kagiso Rabada)
7. Washington Sundar (inspired by Washington Sundar)
8. Prasidh Krishna (inspired by Prasidh Krishna)
9. Rahul Tewatia (inspired by Rahul Tewatia)
10. Shahrukh Khan (inspired by Shahrukh Khan)
11. Jason Holder (inspired by Jason Holder)

---

# 5. Screens and User Flows

| # | Screen | Purpose | Primary action |
|---|---|---|---|
| 1 | Home / Landing | Entry. Game title, Play Now, How to Play. | Play Now |
| 2 | Format select | Choose match format. 4 cards. | Select format |
| 3 | Team select | Player picks their team from 10 city cards. | Select team card |
| 4 | Opposition select | Pick opponent or randomise. Shows who was picked before proceeding. | Select / Randomise |
| 5 | Toss | Heads or Tails. CSS coin flip. Player decides if they win. Computer 50/50 if it wins. | Call + Bat/Field |
| 6 | Batting innings | Ball-by-ball. Flip Page button. Outcome + flavour line. Two batters shown, swap on odd runs. | Flip Page (each ball) |
| 7 | Innings break | First innings summary. Target set. Top scorers. | Start computer innings |
| 8 | Computer innings | Auto ball-by-ball at 1x. Toggle 2x speed or Simulate to end. Chase context always visible. | 1x / 2x / Simulate |
| 9 | Match result | Win / Loss / Tie. Full scorecard both innings. Not-out batters highlighted green. | Play Again / New Game |
| 10 | How to Play (modal) | Scoring table, format guide, toss rules. Accessible from Home and in-game. | Close |

## 5.1 Screen details

### Screen 1 — Home
- Game logo + Book Cricket title, tagline, Play Now (primary CTA), How to Play (secondary).
- No login prompt. Guest play is the only flow in v1.

### Screen 2 — Format select
- Four format cards in 2x2 grid. Shows: format name, overs, wickets, estimated time.
- Quick Match pre-highlighted as default.

### Screen 3 — Team select
- 10 team cards. Each shows: badge emoji, city, team name, colour strip.
- Tap to select, highlighted border on selected card. Next button appears after selection.

### Screen 4 — Opposition select
- 9 remaining team cards (player's own team excluded).
- Randomise button at top — auto-picks and highlights a team.
- Always shows which opponent was picked before player proceeds.

### Screen 5 — Toss
- Both team names and badges shown. Player taps Heads or Tails.
- CSS coin flip animation (~1.5 seconds). Result announced clearly.
- Player wins toss: two buttons — Bat First / Field First.
- Computer wins toss: 50/50 random decision, announced to player.

### Screen 6 — Batting innings (core screen)
- Persistent scorecard header: team name, score (runs/wickets), overs (e.g. 3.4 / 10), run rate.
- Chase target shown in header when batting second.
- Both batters shown. Striker marked with *. Non-striker shown below with their score.
- Ball ticker: last 6 deliveries as coloured dots (4=green, 6=lime, W=red, Wd=amber, runs=muted).
- Outcome card: page number → last digit → runs → flavour line (player innings only).
- Wide: auto-resolves after ~1s. Shows Wide — extra ball! No tap needed.
- Batters swap after odd runs (1,3,5,7). Swap after each over end. No swap on wide.
- Quit X always visible top-right. Tapping shows confirmation modal.

### Screen 7 — Innings break
- Innings summary: [Team] scored X runs in Y overs for Z wickets.
- Target line: Computer needs X+1 runs to win or vice versa.
- Top 3 scorers from completed innings.
- Single CTA: Start Computer Innings.

### Screen 8 — Computer innings
- Default: ball-by-ball auto-play at 1x speed (~1s per ball).
- Speed strip at top: three pill buttons — 1x (default), 2x (~0.5s per ball), Simulate.
- Simulate: resolves all remaining balls instantly. Book-flip animation (~1.5s). Then shows result.
- Outcome labels shown without flavour lines.
- Live chase context always visible: Needs X more runs off Y balls.
- Target reached mid-innings: ends immediately. All out: ends regardless of overs.

### Screen 9 — Match result
- Large result headline: YOU WIN / YOU LOSE / TIE.
- Margin: Won by X runs or Won by Y wickets.
- Full scorecard for both innings: batter name, R, B, 4s, 6s, SR. Not-out batters in green. Extras row.
- Two CTAs: Play Again (same teams, same format) and New Game (back to Home).

### Screen 10 — How to Play modal
- Scoring table (all 10 digits mapped to outcomes).
- Format guide (overs, wickets, time per format).
- Toss rules. Batter swap rule. Wide rule.
- Accessible via info icon during gameplay.

---

# 6. Game State Object

All state lives in memory (JavaScript object). No server. No localStorage. Refresh = restart.

gameState = {
  format: 'quick' | 'five' | 'ten' | 't20',
  maxOvers: 2 | 5 | 10 | 20,
  maxWickets: 3 | 5 | 10 | 10,
  playerTeam: { id, name, city, colour, emoji, players[] },
  computerTeam: { id, name, city, colour, emoji, players[] },
  tossWinner: 'player' | 'computer',
  battingFirst: 'player' | 'computer',
  innings: [ InningsObject, InningsObject ],
  result: { winner, margin, type: 'runs'|'wickets'|'tie' }
}

InningsObject = {
  battingTeam: 'player' | 'computer',
  totalRuns: number,
  wickets: number,
  legalBalls: number,
  extras: number,
  balls: BallObject[],
  batters: BatterObject[],
  currentStrikerIndex: number,
  currentNonStrikerIndex: number,
  isComplete: boolean
}

BallObject = {
  pageNumber: number,
  lastDigit: number,
  isWide: boolean,
  isWicket: boolean,
  runs: number,
  batterIndex: number,
  flavourLine: string
}

BatterObject = {
  name: string,
  runs: number,
  ballsFaced: number,
  fours: number,
  sixes: number,
  isOut: boolean,
  strikeRate: number
}

Result calculation:
- Target = innings[0].totalRuns + 1
- Win by runs: Margin = innings[0].totalRuns minus innings[1].totalRuns
- Win by wickets: Margin = maxWickets minus innings[1].wickets
- Tie: both teams finish with exactly equal runs

---

# 7. Edge Cases

| Scenario | Correct behaviour |
|---|---|
| Wide on last ball of over | Wide does not end the over. Over must complete with a legal delivery. |
| Wide wins the match | Wide adds 1 extra run. Check win condition after every delivery including wides. Game ends immediately. |
| Wide storm | No cap on wides per over. Re-bowl indefinitely until a legal delivery. No batter swap on any wide. |
| Last wicket falls | Innings ends immediately. No last-batter-standing mechanic. |
| Tie | Display TIE screen. No Super Over in v1. |
| Chase tie on last ball | Computer needs 1 run, gets a wicket (0), all out at same score = TIE. |
| Batter swap at over end | Always swap after last ball of over, regardless of runs scored on that ball. |
| Batter swap + wicket same ball | Wicket: new batter in at striker end. Non-striker stays. No swap. |
| Computer same team as player | Opposition screen removes player's team from the list entirely. |
| Refresh mid-game | State is in-memory only. Refresh loses progress. Player lands on Home. |
| Quit mid-game | X always visible. Confirmation modal always shown. Quit returns to Home. Cancel resumes. |
| Simulate toggled mid-innings | All remaining balls resolved instantly. Same RNG. |
| Target reached mid-over | Innings ends immediately. Do not bowl remaining balls. |

---

# 8. Flavour Lines (Player Innings Only)

Rotate randomly within each pool. No repeat on consecutive balls where possible.

### 0 — Wicket
- Bowled em! The stumps are flying!
- Caught at deep! Long walk back to the pavilion.
- Clean bowled. Didnt see that one coming.
- Thats out! The crowd goes silent.
- Edged and gone! The keeper takes it.
- LBW! Plumb in front, no doubt about that.

### 1 — Single
- Nudged to fine leg. Easy single.
- Worked off the pads. They scamper through.
- Tapped to mid-on. Quick running, one taken.
- Pushed to cover. Just a single.

### 2 — Two runs
- Driven to long-on. Good running, two taken.
- Flicked to square leg. They turn for two.
- Punched through extra cover. Two more!
- Cut to point. The fielder cant stop it — two runs.

### 3 — Three runs
- Lofted over mid-wicket. Great running — three!
- Mis-field at long-off! They sneak three.
- Whipped to deep square. Superb running, three runs.
- Driven hard. Fumble in the deep — three taken.

### 4 — Boundary
- Racing to the boundary! The fielder cant cut it off.
- Driven beautifully through the covers. FOUR!
- Slapped past point. Scoreboard ticking!
- Ramp shot over the keeper. Cheeky four!
- Pulled hard. Screams to the square-leg boundary!

### 5 — Five runs
- Big hit, short of the rope — outstanding running! Five!
- Overthrows from the fielder — five on the board!
- Lofted to long-on. Lands just in, they sprint five!
- Drilled to deep cover. Five with sharp running!

### 6 — Six!
- Into the stands! The crowd erupts!
- Smashed over mid-on — thats a massive SIX!
- Cleared the rope with ease. What a strike!
- Slog sweep. Gone! High, far, and into the crowd!
- Deposited over long-on. Vintage stuff!
- Picked up length early, launched over deep mid-wicket!

### 7 — Seven runs
- Cleared mid-off, lands in play — they run like the wind. Seven!
- Hit hard to long-on. Boundary missed, but seven taken!
- Misfield and overthrow — seven runs, total chaos in the deep!
- Drilled to deep square. They sprint hard — seven on the board!

### 8 — Eight runs
- Almost a six — hit the rope! Brilliant running makes it eight!
- Overthrows AND a boundary — eight runs, total mayhem!
- Launched to deep midwicket. Bounces back — eight big ones!
- Smoked to long-on, they leg it — eight runs, unbelievable!

### 9 — Wide
- Way outside off! Wide called — extra ball coming.
- Thats down the leg side. Wide! One extra, re-bowling.
- Nowhere near the batter — Wide! Free ball.
- Strays too wide. Umpires arm out — extra added.

---

# 9. Design System

## 9.1 Colour tokens

| Token | Hex | Used for |
|---|---|---|
| Background primary | #0f1923 | Page background |
| Background secondary | #111e2a | Scorecard header, cards |
| Background tertiary | #1a2530 | Ball ticker, batter row |
| Accent / CTA | #00d4aa | Flip Page button, active states, not-out scores |
| Accent dark | #003328 | Text on teal buttons |
| Wicket red | #ff6060 | W dot, wicket outcome |
| Boundary green | #00d4aa | 4 dot in ticker |
| Six lime | #aadd00 | 6 dot in ticker |
| Wide amber | #e8923a | Wd dot, wide outcome, chase target text |
| Text primary | #ffffff | All primary text |
| Text secondary | #8a9baa | Labels, subtitles |
| Text muted | #5a7a8a | Inactive states |
| Border | #2a3540 | All dividers and card borders |

## 9.2 Typography
- Font: System sans-serif stack
- Scoreline: 22px, weight 500
- Body: 16px / 1.6 line-height
- Labels: 13px
- Hints: 11px
- Never below 11px. Never above weight 500.

## 9.3 Layout
- Mobile-first. Max content width 480px, centred on desktop.
- Padding: 16px horizontal on mobile.
- All tap targets minimum 44px height.
- Buttons: border-radius 12-14px, full width on mobile.
- Cards: border-radius 10-12px, 1px border (#2a3540), no shadows.

## 9.4 Key UI components

| Component | Spec |
|---|---|
| Flip Page button | Background #00d4aa, text #003328, 500 weight, 17px, full width, 18px vertical padding, 14px radius |
| Scorecard header | Background #111e2a, border-bottom 1px #1e2e3a. Score 22px white 500. Run rate right-aligned in teal. |
| Ball ticker | 26px diameter circles. W=red, 4=teal, 6=lime, Wd=amber, runs=muted |
| Outcome card | Background #0d2820, border 1px #00d4aa, 14px radius. Page number 11px muted, runs 36px teal 500, flavour line 12px |
| Speed controls | Pill strip: 1x, 2x, Simulate. Selected: #00d4aa bg. Unselected: transparent, #8a9baa text. |
| Quit button | X icon, top-right, always visible, #4a6070 |
| Not-out badge | Green badge next to batter name on scorecard |
| Quit modal | Quit game? All progress will be lost. Quit (danger) and Cancel (secondary). Always shown. |

---

# 10. Deferred to v2

| Feature | Note |
|---|---|
| User accounts / login | Guest play validates v1 |
| Leaderboard | Needs server and auth |
| Multiplayer | Needs realtime infrastructure |
| Test match format | innings[] array supports it already |
| Super Over | Ties show TIE screen in v1 |
| Player roles | All 11 batters equal in v1 |
| Sound and music | No audio in v1 |
| Share scorecard | Design result screen to be screenshot-friendly |
| Tournament / league mode | Single match only in v1 |
| Achievements / badges | Needs persistence |
| AI commentary | Flavour lines cover this in v1 |
| Custom team builder | Fixed 10 teams in v1 |
| Dark / light mode toggle | Dark only in v1. Use CSS variables from day 1. |

---

# 11. v1 Success Metrics

| Metric | Definition | Target |
|---|---|---|
| Match completion rate | % of started games reaching result screen | > 70% |
| Avg session duration | Time from home to result | < 8 minutes |
| Replay rate | % of completed games where Play Again is tapped | > 40% |
| Format split | % of games per format | Quick Match > 40% |
| Load to first flip | Time from page load to first Flip Page tap | < 60 seconds |

---

Book Cricket v1 PRD — End of Document. Ready for engineering.