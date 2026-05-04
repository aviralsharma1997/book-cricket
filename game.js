'use strict';

// ============================================================
// TEAMS DATA
// ============================================================
const TEAMS = [
  {
    id: 'mumbai',
    city: 'Mumbai',
    name: 'Mumbai Marauders',
    emoji: '🌊',
    colour: '#1a6bbd',
    players: [
      'Rohan Sharma', 'Surya Kumar Yadav', 'Hardik Pandya', 'Jasprit Bumra',
      'Tilak Varma', 'Quinton De Kock', 'Trent Boult', 'Shardul Thakur',
      'Deepak Chauhan', 'Will Jacks', 'Sherfane Rutherford'
    ]
  },
  {
    id: 'chennai',
    city: 'Chennai',
    name: 'Chennai Cyclones',
    emoji: '🌀',
    colour: '#f5c518',
    players: [
      'Mahesh Dhoni', 'Ruturaj Gaikwad', 'Sanju Samson', 'Shivam Dube',
      'Dewald Brevis', 'Sarfaraz Khan', 'Ravindra Jadeja', 'Rahul Chahar',
      'Khaleel Ahmed', 'Noor Ahmad', 'Anshul Kamboj'
    ]
  },
  {
    id: 'delhi',
    city: 'Delhi',
    name: 'Delhi Dynamos',
    emoji: '⚡',
    colour: '#003087',
    players: [
      'KL Rahul', 'Axar Patel', 'Kuldeep Yadav', 'Karun Nair',
      'Mitchell Starc', 'David Miller', 'Prithvi Shaw', 'Nitish Rana',
      'Tristan Stubbs', 'T. Natarajan', 'Mukesh Kumar'
    ]
  },
  {
    id: 'bangalore',
    city: 'Bangalore',
    name: 'Bangalore Blazers',
    emoji: '🔥',
    colour: '#cc0000',
    players: [
      'Vikram Kohli', 'Rajat Patidar', 'Phil Salt', 'Bhuvaneshwar Kumar',
      'Krunal Pandya', 'Tim David', 'Venkatesh Iyer', 'Devdutt Padikkal',
      'Josh Hazlewood', 'Jacob Bethell', 'Yash Dayal'
    ]
  },
  {
    id: 'kolkata',
    city: 'Kolkata',
    name: 'Kolkata Kings',
    emoji: '👑',
    colour: '#3a225d',
    players: [
      'Sunil Narine', 'Rinku Singh', 'Cameron Green', 'Varun Chakravarthy',
      'Ajinkya Rahane', 'Rovman Powell', 'Matheesha Pathirana', 'Manish Pandey',
      'Rahul Tripathi', 'Rachin Ravindra', 'Kartik Tyagi'
    ]
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    name: 'Hyderabad Hawks',
    emoji: '🦅',
    colour: '#f26522',
    players: [
      'Travis Head', 'Abhishek Sharma', 'Heinrich Klaasen', 'Pat Cummins',
      'Ishan Kishan', 'Nitish Kumar Reddy', 'Liam Livingstone', 'Harshal Patel',
      'Kamindu Mendis', 'Dilshan Madushanka', 'Zeeshan Ansari'
    ]
  },
  {
    id: 'amritsar',
    city: 'Amritsar',
    name: 'Amritsar Arrows',
    emoji: '⚔️',
    colour: '#c8a951',
    players: [
      'Shreyas Iyer', 'Arshdeep Singh', 'Yuzvendra Chahal', 'Marcus Stoinis',
      'Harpreet Brar', 'Prabhsimran Singh', 'Shashank Singh', 'Marco Jansen',
      'Lockie Ferguson', 'Priyansh Arya', 'Nehal Wadhera'
    ]
  },
  {
    id: 'jaipur',
    city: 'Jaipur',
    name: 'Jaipur Strikers',
    emoji: '🌹',
    colour: '#e91e8c',
    players: [
      'Yashasvi Jaiswal', 'Ravindra Jadeja', 'Riyan Parag', 'Jofra Archer',
      'Ravi Bishnoi', 'Shimron Hetmyer', 'Dhruv Jurel', 'Tushar Deshpande',
      'Vaibhav Sooryavanshi', 'Sandeep Sharma', 'Nandre Burger'
    ]
  },
  {
    id: 'lucknow',
    city: 'Lucknow',
    name: 'Lucknow Lions',
    emoji: '🦁',
    colour: '#e8923a',
    players: [
      'Rishabh Pant', 'Nicholas Pooran', 'Mohammed Shami', 'Aiden Markram',
      'Mitchell Marsh', 'Mayank Yadav', 'Avesh Khan', 'Ayush Badoni',
      'Anrich Nortje', 'Abdul Samad', 'Arjun Tendulkar'
    ]
  },
  {
    id: 'ahmedabad',
    city: 'Ahmedabad',
    name: 'Ahmedabad Titans',
    emoji: '⚙️',
    colour: '#1c3f6e',
    players: [
      'Shubman Gill', 'Rashid Khan', 'Jos Buttler', 'Mohammed Siraj',
      'Sai Sudharsan', 'Kagiso Rabada', 'Washington Sundar', 'Prasidh Krishna',
      'Rahul Tewatia', 'Shahrukh Khan', 'Jason Holder'
    ]
  }
];

// ============================================================
// FORMATS DATA
// ============================================================
const FORMATS = [
  { id: 'quick', name: 'Quick Match',    overs: 2,  wickets: 3,  time: '~3 min' },
  { id: 'five',  name: '5 Over Bash',    overs: 5,  wickets: 5,  time: '~6 min' },
  { id: 'ten',   name: '10 Over Clash',  overs: 10, wickets: 10, time: '~10 min' },
  { id: 't20',   name: 'T20',            overs: 20, wickets: 10, time: '~18 min' }
];

// ============================================================
// FLAVOUR LINES (player innings only)
// ============================================================
const FLAVOUR = {
  0: [
    "Bowled 'em! The stumps are flying!",
    "Caught at deep! Long walk back to the pavilion.",
    "Clean bowled. Didn't see that one coming.",
    "That's out! The crowd goes silent.",
    "Edged and gone! The keeper takes it.",
    "LBW! Plumb in front, no doubt about that."
  ],
  1: [
    "Nudged to fine leg. Easy single.",
    "Worked off the pads. They scamper through.",
    "Tapped to mid-on. Quick running, one taken.",
    "Pushed to cover. Just a single."
  ],
  2: [
    "Driven to long-on. Good running, two taken.",
    "Flicked to square leg. They turn for two.",
    "Punched through extra cover. Two more!",
    "Cut to point. The fielder can't stop it — two runs."
  ],
  3: [
    "Lofted over mid-wicket. Great running — three!",
    "Mis-field at long-off! They sneak three.",
    "Whipped to deep square. Superb running, three runs.",
    "Driven hard. Fumble in the deep — three taken."
  ],
  4: [
    "Racing to the boundary! The fielder can't cut it off.",
    "Driven beautifully through the covers. FOUR!",
    "Slapped past point. Scoreboard ticking!",
    "Ramp shot over the keeper. Cheeky four!",
    "Pulled hard. Screams to the square-leg boundary!"
  ],
  5: [
    "Big hit, short of the rope — outstanding running! Five!",
    "Overthrows from the fielder — five on the board!",
    "Lofted to long-on. Lands just in, they sprint five!",
    "Drilled to deep cover. Five with sharp running!"
  ],
  6: [
    "Into the stands! The crowd erupts!",
    "Smashed over mid-on — that's a massive SIX!",
    "Cleared the rope with ease. What a strike!",
    "Slog sweep. Gone! High, far, and into the crowd!",
    "Deposited over long-on. Vintage stuff!",
    "Picked up length early, launched over deep mid-wicket!"
  ],
  7: [
    "Cleared mid-off, lands in play — they run like the wind. Seven!",
    "Hit hard to long-on. Boundary missed, but seven taken!",
    "Misfield and overthrow — seven runs, total chaos in the deep!",
    "Drilled to deep square. They sprint hard — seven on the board!"
  ],
  8: [
    "Almost a six — hit the rope! Brilliant running makes it eight!",
    "Overthrows AND a boundary — eight runs, total mayhem!",
    "Launched to deep midwicket. Bounces back — eight big ones!",
    "Smoked to long-on, they leg it — eight runs, unbelievable!"
  ],
  9: [
    "Way outside off! Wide called — extra ball coming.",
    "That's down the leg side. Wide! One extra, re-bowling.",
    "Nowhere near the batter — Wide! Free ball.",
    "Strays too wide. Umpire's arm out — extra added."
  ]
};

// ============================================================
// GAME STATE
// ============================================================
let gameState = {
  format: null,
  maxOvers: 0,
  maxWickets: 0,
  playerTeam: null,
  computerTeam: null,
  tossWinner: null,
  battingFirst: null,
  innings: [],
  result: null
};

// Prevents Flip Page re-entry during wide auto-re-bowl
let ballLocked = false;

// Computer innings state
let computerSpeed    = '1x';
let computerBallTimer = null;
let computerInningsIdx = 1;

// Tracks which innings index the player is batting in
let playerInningsIdx = 0;

// Tracks last flavour index per digit to avoid consecutive repeats
const lastFlavourIndex = {};

// ============================================================
// SCREEN MANAGEMENT
// ============================================================
const SCREENS = [
  'screen-home',
  'screen-format',
  'screen-team',
  'screen-opposition',
  'screen-toss',
  'screen-batting',
  'screen-innings-break',
  'screen-computer',
  'screen-result'
];

function showScreen(id) {
  SCREENS.forEach(screenId => {
    const el = document.getElementById(screenId);
    if (el) el.classList.remove('active');
  });
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
}

function showModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function hideModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

// ============================================================
// UTILITY
// ============================================================
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function rollPage() {
  const pageNumber = Math.floor(Math.random() * 999) + 1;
  return { pageNumber, lastDigit: pageNumber % 10 };
}

function getFlavour(digit) {
  const pool = FLAVOUR[digit];
  let idx;
  do {
    idx = randomInt(0, pool.length - 1);
  } while (pool.length > 1 && idx === lastFlavourIndex[digit]);
  lastFlavourIndex[digit] = idx;
  return pool[idx];
}

function calcRunRate(runs, legalBalls) {
  if (legalBalls === 0) return '0.00';
  return ((runs / legalBalls) * 6).toFixed(2);
}

function formatOvers(legalBalls) {
  const overs = Math.floor(legalBalls / 6);
  const balls = legalBalls % 6;
  return `${overs}.${balls}`;
}

function makeInnings(battingTeam) {
  return {
    battingTeam,
    totalRuns: 0,
    wickets: 0,
    legalBalls: 0,
    extras: 0,
    balls: [],
    batters: [],
    currentStrikerIndex: 0,
    currentNonStrikerIndex: 1,
    isComplete: false
  };
}

function makeBatter(name) {
  return { name, runs: 0, ballsFaced: 0, fours: 0, sixes: 0, isOut: false, strikeRate: 0 };
}

// ============================================================
// INIT (called on DOMContentLoaded)
// ============================================================
function init() {
  renderFormatCards();
  renderTeamCards();
  bindHomeButtons();
  bindFormatButtons();
  bindTeamButtons();
  bindOppositionButtons();
  bindTossButtons();
  bindBattingButtons();
  bindInningsBreakButtons();
  bindComputerButtons();
  bindResultButtons();
  bindQuitButtons();
  bindModalButtons();
}

// ============================================================
// RENDER: FORMAT CARDS
// ============================================================
function renderFormatCards() {
  const grid = document.getElementById('format-grid');
  if (!grid) return;
  grid.innerHTML = FORMATS.map(f => `
    <div class="format-card${f.id === 'quick' ? ' selected' : ''}"
         data-format="${f.id}"
         role="button" tabindex="0">
      <div class="format-card-name">${f.name}</div>
      <div class="format-card-meta">${f.overs} overs<br>${f.wickets} wickets</div>
      <div class="format-card-time">${f.time}</div>
    </div>
  `).join('');

  // Pre-select Quick Match
  gameState.format = 'quick';
  gameState.maxOvers = 2;
  gameState.maxWickets = 3;
  document.getElementById('btn-format-next').disabled = false;

  grid.querySelectorAll('.format-card').forEach(card => {
    card.addEventListener('click', () => selectFormat(card.dataset.format));
  });
}

function selectFormat(id) {
  const f = FORMATS.find(x => x.id === id);
  if (!f) return;
  gameState.format = f.id;
  gameState.maxOvers = f.overs;
  gameState.maxWickets = f.wickets;

  document.querySelectorAll('.format-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.format === id);
  });
  document.getElementById('btn-format-next').disabled = false;
}

// ============================================================
// RENDER: TEAM CARDS
// ============================================================
function renderTeamCards(containerId = 'team-grid', excludeId = null) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  const teams = excludeId ? TEAMS.filter(t => t.id !== excludeId) : TEAMS;
  grid.innerHTML = teams.map(t => `
    <div class="team-card" data-team="${t.id}" role="button" tabindex="0">
      <div class="team-card-strip" style="background:${t.colour}"></div>
      <div class="team-card-badge">${t.emoji}</div>
      <div class="team-card-city">${t.city}</div>
      <div class="team-card-name">${t.name}</div>
    </div>
  `).join('');
}

// ============================================================
// BUTTON BINDINGS
// ============================================================
function bindHomeButtons() {
  document.getElementById('btn-play').addEventListener('click', () => {
    renderFormatCards();
    showScreen('screen-format');
  });
  document.getElementById('btn-how-to-play').addEventListener('click', () => {
    showModal('modal-how-to-play');
  });
}

function bindFormatButtons() {
  document.getElementById('btn-back-format').addEventListener('click', () => {
    showScreen('screen-home');
  });
  document.getElementById('btn-format-next').addEventListener('click', () => {
    renderTeamCards('team-grid');
    bindTeamCardClicks();
    document.getElementById('btn-team-next').disabled = true;
    gameState.playerTeam = null;
    showScreen('screen-team');
  });
}

function bindTeamButtons() {
  document.getElementById('btn-back-team').addEventListener('click', () => {
    showScreen('screen-format');
  });
  document.getElementById('btn-team-next').addEventListener('click', () => {
    if (!gameState.playerTeam) return;
    const p = gameState.playerTeam;
    document.getElementById('your-team-bar').innerHTML =
      `<span class="your-team-label">You</span>${p.emoji} ${p.name}`;
    renderTeamCards('opposition-grid', p.id);
    bindOppositionCardClicks();
    document.getElementById('btn-opposition-next').disabled = true;
    document.getElementById('opposition-selected').classList.add('hidden');
    gameState.computerTeam = null;
    showScreen('screen-opposition');
  });
  bindTeamCardClicks();
}

function bindTeamCardClicks() {
  document.querySelectorAll('#team-grid .team-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#team-grid .team-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      gameState.playerTeam = TEAMS.find(t => t.id === card.dataset.team);
      document.getElementById('btn-team-next').disabled = false;
    });
  });
}

function bindOppositionButtons() {
  document.getElementById('btn-back-opposition').addEventListener('click', () => {
    showScreen('screen-team');
  });
  document.getElementById('btn-randomise').addEventListener('click', () => {
    const cards = document.querySelectorAll('#opposition-grid .team-card');
    if (!cards.length) return;
    const idx = randomInt(0, cards.length - 1);
    cards.forEach(c => c.classList.remove('selected'));
    cards[idx].classList.add('selected');
    const team = TEAMS.find(t => t.id === cards[idx].dataset.team);
    setOppositionSelection(team);
  });
  document.getElementById('btn-opposition-next').addEventListener('click', () => {
    if (!gameState.computerTeam) return;
    setupTossScreen();
    showScreen('screen-toss');
  });
}

function bindOppositionCardClicks() {
  document.querySelectorAll('#opposition-grid .team-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#opposition-grid .team-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const team = TEAMS.find(t => t.id === card.dataset.team);
      setOppositionSelection(team);
    });
  });
}

function setOppositionSelection(team) {
  gameState.computerTeam = team;
  const el = document.getElementById('opposition-selected');
  el.textContent = `Playing against: ${team.emoji} ${team.name}`;
  el.classList.remove('hidden');
  document.getElementById('btn-opposition-next').disabled = false;
}

function bindTossButtons() {
  document.getElementById('btn-heads').addEventListener('click', () => flipCoin('heads'));
  document.getElementById('btn-tails').addEventListener('click', () => flipCoin('tails'));
}

function flipCoin(playerCall) {
  document.getElementById('btn-heads').disabled = true;
  document.getElementById('btn-tails').disabled = true;

  const result = Math.random() < 0.5 ? 'heads' : 'tails';
  const coin = document.getElementById('coin');
  coin.classList.remove('flip-heads', 'flip-tails');
  void coin.offsetWidth; // force reflow to restart animation
  coin.classList.add(result === 'heads' ? 'flip-heads' : 'flip-tails');

  setTimeout(() => showTossResult(playerCall, result), 1600);
}

function showTossResult(playerCall, coinResult) {
  const playerWon = playerCall === coinResult;
  gameState.tossWinner = playerWon ? 'player' : 'computer';

  document.getElementById('toss-call').classList.add('hidden');
  const el = document.getElementById('toss-result');
  const c = gameState.computerTeam;
  const resultLabel = coinResult.charAt(0).toUpperCase() + coinResult.slice(1);

  if (playerWon) {
    el.innerHTML = `
      <div class="toss-result-text">It's ${resultLabel}! You win the toss.</div>
      <div class="toss-result-sub">What would you like to do?</div>
      <div class="toss-choice-buttons">
        <button class="btn-primary" id="btn-bat-first">Bat First</button>
        <button class="btn-secondary" id="btn-field-first">Field First</button>
      </div>`;
    document.getElementById('btn-bat-first').addEventListener('click', () => {
      gameState.battingFirst = 'player';
      proceedFromToss();
    });
    document.getElementById('btn-field-first').addEventListener('click', () => {
      gameState.battingFirst = 'computer';
      proceedFromToss();
    });
  } else {
    gameState.battingFirst = Math.random() < 0.5 ? 'computer' : 'player';
    const decision = gameState.battingFirst === 'computer'
      ? `${c.emoji} ${c.name} chose to bat first`
      : `${c.emoji} ${c.name} chose to field — you bat first`;
    el.innerHTML = `
      <div class="toss-result-text">It's ${resultLabel}! Computer wins the toss.</div>
      <div class="toss-result-sub">${decision}</div>
      <button class="btn-primary" id="btn-toss-continue">Continue →</button>`;
    document.getElementById('btn-toss-continue').addEventListener('click', proceedFromToss);
  }
}

function proceedFromToss() {
  // Always start with whichever team bats first in innings[0]
  startInnings(0, gameState.battingFirst);
}

// ============================================================
// INNINGS SETUP
// ============================================================
function startInnings(inningsIndex, battingTeamSide) {
  const team = battingTeamSide === 'player' ? gameState.playerTeam : gameState.computerTeam;
  const inn = makeInnings(battingTeamSide);
  inn.batters = team.players.map(name => makeBatter(name));
  gameState.innings[inningsIndex] = inn;

  if (battingTeamSide === 'player') {
    setupBattingScreen(inningsIndex);
    showScreen('screen-batting');
  } else {
    setupComputerScreen(inningsIndex);
    showScreen('screen-computer');
  }
}

function bindBattingButtons() {
  document.getElementById('btn-flip').addEventListener('click', () => {
    if (!ballLocked) bowlBall();
  });
}

// ============================================================
// BATTING SCREEN SETUP + RENDER
// ============================================================
function setupBattingScreen(inningsIndex) {
  ballLocked = false;
  playerInningsIdx = inningsIndex;
  const inn = gameState.innings[inningsIndex];
  const team = inn.battingTeam === 'player' ? gameState.playerTeam : gameState.computerTeam;
  document.getElementById('batting-team-name').textContent = `${team.emoji} ${team.name}`;

  // Show chase target when batting second
  const chaseEl = document.getElementById('chase-target');
  if (inningsIndex === 1 && gameState.innings[0]) {
    const target = gameState.innings[0].totalRuns + 1;
    chaseEl.textContent = `Target: ${target}`;
    chaseEl.classList.remove('hidden');
  } else {
    chaseEl.classList.add('hidden');
  }

  document.getElementById('outcome-card').innerHTML =
    '<p class="outcome-hint">Tap Flip Page to bowl the first ball</p>';
  document.getElementById('btn-flip').disabled = false;
  renderBattingHeader(inn);
  renderBattersPanel(inn);
  renderBallTicker(inn);
}

function renderBattingHeader(inn) {
  document.getElementById('batting-score').textContent =
    `${inn.totalRuns}/${inn.wickets}`;
  document.getElementById('batting-overs').textContent =
    `${formatOvers(inn.legalBalls)} / ${gameState.maxOvers} ov`;
  document.getElementById('batting-rr').textContent =
    `RR ${calcRunRate(inn.totalRuns, inn.legalBalls)}`;
}

function renderBattersPanel(inn) {
  const s = inn.batters[inn.currentStrikerIndex];
  const ns = inn.batters[inn.currentNonStrikerIndex];
  document.getElementById('batters-panel').innerHTML = `
    <div class="batter-row">
      <div class="batter-name">
        <span class="striker-mark">●</span>${s.name}
      </div>
      <div class="batter-stats">
        ${s.runs} <span class="balls">(${s.ballsFaced})</span>
      </div>
    </div>
    <div class="batter-row">
      <div class="batter-name">${ns.name}</div>
      <div class="batter-stats">
        ${ns.runs} <span class="balls">(${ns.ballsFaced})</span>
      </div>
    </div>`;
}

function renderBallTicker(inn) {
  const recent = inn.balls.slice(-6);
  document.getElementById('ball-ticker').innerHTML = recent.map(b => {
    if (b.isWide)   return `<div class="ball-dot dot-wide">Wd</div>`;
    if (b.isWicket) return `<div class="ball-dot dot-wicket">W</div>`;
    if (b.runs === 6) return `<div class="ball-dot dot-six">6</div>`;
    if (b.runs === 4) return `<div class="ball-dot dot-four">4</div>`;
    return `<div class="ball-dot">${b.runs}</div>`;
  }).join('');
}

function renderOutcomeCard(ball) {
  let display, cls = '';
  if (ball.isWide)        { display = 'Wide — extra ball!'; cls = 'is-wide'; }
  else if (ball.isWicket) { display = 'OUT!'; cls = 'is-wicket'; }
  else if (ball.runs === 6) { display = 'SIX!'; cls = 'is-six'; }
  else if (ball.runs === 4) { display = 'FOUR!'; }
  else                      { display = `${ball.runs}`; }

  document.getElementById('outcome-card').innerHTML = `
    <div class="outcome-page-num">Page ${ball.pageNumber}</div>
    <div class="outcome-runs-display ${cls}">${display}</div>
    <div class="outcome-flavour">${ball.flavourLine}</div>`;
}

// ============================================================
// CORE SCORING ENGINE
// ============================================================
function bowlBall() {
  const inn = gameState.innings[playerInningsIdx];
  const { pageNumber, lastDigit } = rollPage();
  const isWide   = lastDigit === 9;
  const isWicket = lastDigit === 0;
  const runs     = (isWide || isWicket) ? 0 : lastDigit;

  const ball = {
    pageNumber, lastDigit, isWide, isWicket,
    runs: isWide ? 0 : runs,
    batterIndex: inn.currentStrikerIndex,
    flavourLine: getFlavour(lastDigit)
  };
  inn.balls.push(ball);

  if (isWide) {
    inn.totalRuns += 1;
    inn.extras   += 1;
    renderBattingHeader(inn);
    renderBallTicker(inn);
    renderOutcomeCard(ball);
    // Check if wide reached the target (second innings only)
    if (playerInningsIdx === 1 && gameState.innings[0] &&
        inn.totalRuns >= gameState.innings[0].totalRuns + 1) {
      inn.isComplete = true;
      document.getElementById('btn-flip').disabled = true;
      setTimeout(endPlayerInnings, 1000);
      return;
    }
    // Auto re-bowl after 1 s — no tap needed
    ballLocked = true;
    document.getElementById('btn-flip').disabled = true;
    setTimeout(() => {
      if (!inn.isComplete) {
        ballLocked = false;
        document.getElementById('btn-flip').disabled = false;
        bowlBall();
      }
    }, 1000);
    return;
  }

  // Legal delivery
  const striker = inn.batters[inn.currentStrikerIndex];
  striker.ballsFaced++;
  inn.legalBalls++;

  if (isWicket) {
    striker.isOut = true;
    inn.wickets++;
    if (inn.wickets < gameState.maxWickets) {
      const next = nextBatterIndex(inn);
      if (next !== -1) inn.currentStrikerIndex = next;
    }
  } else {
    striker.runs += runs;
    inn.totalRuns += runs;
    if (runs === 4) striker.fours++;
    if (runs === 6) striker.sixes++;
  }

  // Batter swap (PRD §2.2):
  // wicket → no swap, even at over end
  // over end → always swap (non-wicket)
  // odd runs, non-over-end → swap
  const overEnd = inn.legalBalls % 6 === 0;
  if (!isWicket) {
    if (overEnd || [1, 3, 5, 7].includes(runs)) swapBatters(inn);
  }

  renderBattingHeader(inn);
  renderBattersPanel(inn);
  renderBallTicker(inn);
  renderOutcomeCard(ball);

  // Innings end check (never mid-wide — wides returned early above)
  const targetReached = playerInningsIdx === 1 &&
    gameState.innings[0] &&
    inn.totalRuns >= gameState.innings[0].totalRuns + 1;

  if (targetReached || inn.wickets >= gameState.maxWickets ||
      inn.legalBalls >= gameState.maxOvers * 6) {
    inn.isComplete = true;
    document.getElementById('btn-flip').disabled = true;
    setTimeout(endPlayerInnings, 1200);
  }
}

function swapBatters(inn) {
  [inn.currentStrikerIndex, inn.currentNonStrikerIndex] =
    [inn.currentNonStrikerIndex, inn.currentStrikerIndex];
}

function nextBatterIndex(inn) {
  for (let i = 0; i < inn.batters.length; i++) {
    if (!inn.batters[i].isOut && i !== inn.currentNonStrikerIndex) return i;
  }
  return -1;
}

function endPlayerInnings() {
  if (gameState.battingFirst === 'player') {
    // Player batted first — show break, then computer chases
    renderInningsBreak();
    showScreen('screen-innings-break');
  } else {
    // Player batted second — game over
    calcResult();
    renderResultScreen();
    showScreen('screen-result');
  }
}

// ============================================================
// INNINGS BREAK SCREEN
// ============================================================
function renderInningsBreak() {
  const inn = gameState.innings[0];
  const team = inn.battingTeam === 'player' ? gameState.playerTeam : gameState.computerTeam;
  const oversDisplay = formatOvers(inn.legalBalls);
  const allOut = inn.wickets >= gameState.maxWickets;
  const target = inn.totalRuns + 1;

  // Summary card
  document.getElementById('innings-summary').innerHTML = `
    <div class="summary-score">${inn.totalRuns}/${inn.wickets}</div>
    <div class="summary-detail">
      ${team.emoji} ${team.name} · ${oversDisplay} overs${allOut ? ' · All out' : ''}
    </div>
    ${inn.extras > 0 ? `<div class="summary-extras">Extras: ${inn.extras}</div>` : ''}`;

  // Target line
  const chasingTeam = inn.battingTeam === 'player' ? gameState.computerTeam : gameState.playerTeam;
  document.getElementById('target-line').textContent =
    `${chasingTeam.emoji} ${chasingTeam.name} need ${target} to win`;

  // Top 3 scorers (batters who faced ≥1 ball, sorted by runs desc)
  const scored = inn.batters
    .filter(b => b.ballsFaced > 0)
    .sort((a, b) => b.runs - a.runs)
    .slice(0, 3);

  document.getElementById('top-scorers').innerHTML = `
    <div class="top-scorers-header">Top Scorers</div>
    ${scored.map(b => `
      <div class="top-scorer-row">
        <span class="top-scorer-name">${b.name}${!b.isOut ? ' <span class="not-out-star">★</span>' : ''}</span>
        <span class="top-scorer-score">${b.runs} <span class="top-scorer-balls">(${b.ballsFaced})</span></span>
      </div>`).join('')}`;

  // Update CTA label based on who bats next
  const secondTeam = inn.battingTeam === 'player' ? 'computer' : 'player';
  document.getElementById('btn-start-computer-innings').textContent =
    secondTeam === 'computer' ? 'Start Computer Innings' : 'Start Your Innings';
}

function bindInningsBreakButtons() {
  document.getElementById('btn-start-computer-innings').addEventListener('click', () => {
    // innings[1] is always the second innings; batting team depends on who went first
    const secondTeam = gameState.battingFirst === 'player' ? 'computer' : 'player';
    startInnings(1, secondTeam);
  });
}

// ============================================================
// COMPUTER INNINGS SCREEN
// ============================================================
function setupComputerScreen(inningsIndex) {
  computerInningsIdx = inningsIndex;
  computerSpeed = '1x';
  if (computerBallTimer) clearTimeout(computerBallTimer);

  const team = gameState.computerTeam;
  document.getElementById('computer-team-name').textContent = `${team.emoji} ${team.name}`;
  document.getElementById('computer-score').textContent = '0/0';
  document.getElementById('computer-overs').textContent = `0.0 / ${gameState.maxOvers} ov`;
  document.getElementById('computer-rr').textContent = 'RR 0.00';
  document.getElementById('computer-ball-ticker').innerHTML = '';
  document.getElementById('computer-outcome-card').innerHTML =
    '<p class="outcome-hint">Computer innings starting…</p>';

  document.querySelectorAll('.speed-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.speed === '1x'));

  const target = getComputerTarget(inningsIndex);
  renderChaseContext(gameState.innings[inningsIndex], target);
  renderComputerBattersPanel(gameState.innings[inningsIndex]);

  computerBallTimer = setTimeout(runComputerBall, 1000);
}

function getComputerTarget(inningsIndex) {
  if (inningsIndex === 0) return null;
  const first = gameState.innings[0];
  return first ? first.totalRuns + 1 : null;
}

function runComputerBall() {
  const inn    = gameState.innings[computerInningsIdx];
  const target = getComputerTarget(computerInningsIdx);
  if (inn.isComplete) return;

  const { pageNumber, lastDigit } = rollPage();
  const isWide   = lastDigit === 9;
  const isWicket = lastDigit === 0;
  const runs     = (isWide || isWicket) ? 0 : lastDigit;

  const ball = { pageNumber, lastDigit, isWide, isWicket,
                 runs: isWide ? 0 : runs,
                 batterIndex: inn.currentStrikerIndex, flavourLine: '' };
  inn.balls.push(ball);

  if (isWide) {
    inn.totalRuns += 1;
    inn.extras   += 1;
    renderComputerAll(inn, target, ball);
    if (target !== null && inn.totalRuns >= target) {
      inn.isComplete = true;
      setTimeout(endComputerInnings, 800);
    } else {
      // Wide re-bowl at same speed cadence, min 500ms
      const delay = computerSpeed === '2x' ? 350 : 600;
      computerBallTimer = setTimeout(runComputerBall, delay);
    }
    return;
  }

  // Legal delivery
  const striker = inn.batters[inn.currentStrikerIndex];
  striker.ballsFaced++;
  inn.legalBalls++;

  if (isWicket) {
    striker.isOut = true;
    inn.wickets++;
    if (inn.wickets < gameState.maxWickets) {
      const next = nextBatterIndex(inn);
      if (next !== -1) inn.currentStrikerIndex = next;
    }
  } else {
    striker.runs += runs;
    inn.totalRuns += runs;
    if (runs === 4) striker.fours++;
    if (runs === 6) striker.sixes++;
  }

  const overEnd = inn.legalBalls % 6 === 0;
  if (!isWicket && (overEnd || [1, 3, 5, 7].includes(runs))) swapBatters(inn);

  renderComputerAll(inn, target, ball);

  const targetReached = target !== null && inn.totalRuns >= target;
  if (targetReached || inn.wickets >= gameState.maxWickets ||
      inn.legalBalls >= gameState.maxOvers * 6) {
    inn.isComplete = true;
    setTimeout(endComputerInnings, 1000);
    return;
  }

  scheduleNextComputerBall();
}

function scheduleNextComputerBall() {
  const delay = computerSpeed === '2x' ? 500 : 1000;
  computerBallTimer = setTimeout(runComputerBall, delay);
}

function simulateAllBalls() {
  if (computerBallTimer) clearTimeout(computerBallTimer);
  const inn    = gameState.innings[computerInningsIdx];
  const target = getComputerTarget(computerInningsIdx);
  if (inn.isComplete) return;

  document.getElementById('computer-outcome-card').innerHTML =
    '<p class="outcome-hint">📖 Simulating…</p>';

  while (!inn.isComplete) {
    const { pageNumber, lastDigit } = rollPage();
    const isWide   = lastDigit === 9;
    const isWicket = lastDigit === 0;
    const runs     = (isWide || isWicket) ? 0 : lastDigit;

    const ball = { pageNumber, lastDigit, isWide, isWicket,
                   runs: isWide ? 0 : runs,
                   batterIndex: inn.currentStrikerIndex, flavourLine: '' };
    inn.balls.push(ball);

    if (isWide) {
      inn.totalRuns += 1;
      inn.extras   += 1;
      if (target !== null && inn.totalRuns >= target) inn.isComplete = true;
      continue;
    }

    const striker = inn.batters[inn.currentStrikerIndex];
    striker.ballsFaced++;
    inn.legalBalls++;

    if (isWicket) {
      striker.isOut = true;
      inn.wickets++;
      if (inn.wickets < gameState.maxWickets) {
        const next = nextBatterIndex(inn);
        if (next !== -1) inn.currentStrikerIndex = next;
      }
    } else {
      striker.runs += runs;
      inn.totalRuns += runs;
      if (runs === 4) striker.fours++;
      if (runs === 6) striker.sixes++;
    }

    const overEnd = inn.legalBalls % 6 === 0;
    if (!isWicket && (overEnd || [1, 3, 5, 7].includes(runs))) swapBatters(inn);

    if ((target !== null && inn.totalRuns >= target) ||
        inn.wickets >= gameState.maxWickets ||
        inn.legalBalls >= gameState.maxOvers * 6) {
      inn.isComplete = true;
    }
  }

  setTimeout(() => {
    renderComputerAll(inn, target, inn.balls[inn.balls.length - 1]);
    setTimeout(endComputerInnings, 1000);
  }, 1500);
}

function renderComputerAll(inn, target, lastBall) {
  renderComputerHeader(inn);
  renderComputerBattersPanel(inn);
  renderComputerBallTicker(inn);
  renderChaseContext(inn, target);
  if (lastBall) renderComputerOutcomeCard(lastBall);
}

function renderComputerHeader(inn) {
  document.getElementById('computer-score').textContent =
    `${inn.totalRuns}/${inn.wickets}`;
  document.getElementById('computer-overs').textContent =
    `${formatOvers(inn.legalBalls)} / ${gameState.maxOvers} ov`;
  document.getElementById('computer-rr').textContent =
    `RR ${calcRunRate(inn.totalRuns, inn.legalBalls)}`;
}

function renderComputerBattersPanel(inn) {
  const s  = inn.batters[inn.currentStrikerIndex];
  const ns = inn.batters[inn.currentNonStrikerIndex];
  document.getElementById('computer-batters-panel').innerHTML = `
    <div class="batter-row">
      <div class="batter-name"><span class="striker-mark">●</span>${s.name}</div>
      <div class="batter-stats">${s.runs} <span class="balls">(${s.ballsFaced})</span></div>
    </div>
    <div class="batter-row">
      <div class="batter-name">${ns.name}</div>
      <div class="batter-stats">${ns.runs} <span class="balls">(${ns.ballsFaced})</span></div>
    </div>`;
}

function renderComputerBallTicker(inn) {
  document.getElementById('computer-ball-ticker').innerHTML =
    inn.balls.slice(-6).map(b => {
      if (b.isWide)     return `<div class="ball-dot dot-wide">Wd</div>`;
      if (b.isWicket)   return `<div class="ball-dot dot-wicket">W</div>`;
      if (b.runs === 6) return `<div class="ball-dot dot-six">6</div>`;
      if (b.runs === 4) return `<div class="ball-dot dot-four">4</div>`;
      return `<div class="ball-dot">${b.runs}</div>`;
    }).join('');
}

function renderComputerOutcomeCard(ball) {
  let display, cls = '';
  if (ball.isWide)          { display = 'Wide'; cls = 'is-wide'; }
  else if (ball.isWicket)   { display = 'OUT!'; cls = 'is-wicket'; }
  else if (ball.runs === 6) { display = 'SIX!'; cls = 'is-six'; }
  else if (ball.runs === 4) { display = 'FOUR!'; }
  else                      { display = `${ball.runs}`; }
  document.getElementById('computer-outcome-card').innerHTML = `
    <div class="outcome-page-num">Page ${ball.pageNumber}</div>
    <div class="outcome-runs-display ${cls}">${display}</div>`;
}

function renderChaseContext(inn, target) {
  const el = document.getElementById('chase-context');
  if (target === null) { el.textContent = ''; return; }
  const runsNeeded = target - inn.totalRuns;
  const ballsLeft  = gameState.maxOvers * 6 - inn.legalBalls;
  if (runsNeeded <= 0)   { el.textContent = 'Target reached!'; return; }
  if (ballsLeft  <= 0)   { el.textContent = 'Innings over'; return; }
  el.textContent = `Needs ${runsNeeded} more off ${ballsLeft} ball${ballsLeft !== 1 ? 's' : ''}`;
}

function endComputerInnings() {
  if (computerBallTimer) clearTimeout(computerBallTimer);
  if (gameState.battingFirst === 'computer') {
    // Computer batted first — show break, then player chases
    renderInningsBreak();
    showScreen('screen-innings-break');
  } else {
    // Computer batted second — game over
    calcResult();
    renderResultScreen();
    showScreen('screen-result');
  }
}

function bindComputerButtons() {
  document.querySelectorAll('.speed-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const speed = btn.dataset.speed;
      document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (speed === 'simulate') { simulateAllBalls(); return; }
      computerSpeed = speed;
      if (computerBallTimer) clearTimeout(computerBallTimer);
      const inn = gameState.innings[computerInningsIdx];
      if (inn && !inn.isComplete) scheduleNextComputerBall();
    });
  });
}

// ============================================================
// RESULT SCREEN
// ============================================================
function calcResult() {
  const inn0 = gameState.innings[0]; // batting-first innings
  const inn1 = gameState.innings[1]; // chasing innings
  if (!inn0 || !inn1) return;

  const target = inn0.totalRuns + 1;
  let winner, type, margin;

  if (inn1.totalRuns >= target) {
    winner = inn1.battingTeam;
    type   = 'wickets';
    margin = gameState.maxWickets - inn1.wickets;
  } else if (inn1.totalRuns === inn0.totalRuns) {
    winner = 'tie';
    type   = 'tie';
    margin = 0;
  } else {
    winner = inn0.battingTeam;
    type   = 'runs';
    margin = inn0.totalRuns - inn1.totalRuns;
  }

  gameState.result = { winner, type, margin };
}

function renderResultScreen() {
  if (!gameState.result) calcResult();
  if (!gameState.result) return;
  const { winner, type, margin } = gameState.result;
  const isPlayer = winner === 'player';
  const isTie    = winner === 'tie';

  // Headline
  const headlineEl = document.getElementById('result-headline');
  headlineEl.textContent = isTie ? 'TIE' : isPlayer ? 'YOU WIN!' : 'YOU LOSE';
  headlineEl.className   = `result-headline ${isTie ? 'tie' : isPlayer ? 'win' : 'loss'}`;

  // Margin
  let marginText = '';
  if (!isTie) {
    marginText = type === 'runs'
      ? `${isPlayer ? gameState.playerTeam.emoji : gameState.computerTeam.emoji} Won by ${margin} run${margin !== 1 ? 's' : ''}`
      : `${isPlayer ? gameState.playerTeam.emoji : gameState.computerTeam.emoji} Won by ${margin} wicket${margin !== 1 ? 's' : ''}`;
  }
  document.getElementById('result-margin').textContent = marginText;

  // Full scorecard — both innings
  const inn0 = gameState.innings[0];
  const inn1 = gameState.innings[1];
  const team0 = inn0.battingTeam === 'player' ? gameState.playerTeam : gameState.computerTeam;
  const team1 = inn1.battingTeam === 'player' ? gameState.playerTeam : gameState.computerTeam;

  document.getElementById('full-scorecard').innerHTML =
    buildInningsScorecard(inn0, team0) + buildInningsScorecard(inn1, team1);
}

function buildInningsScorecard(inn, team) {
  const batters = inn.batters.filter(b =>
    b.ballsFaced > 0 || (!b.isOut && inn.batters.indexOf(b) === inn.currentStrikerIndex));

  const rows = batters.map(b => {
    const sr  = b.ballsFaced > 0 ? ((b.runs / b.ballsFaced) * 100).toFixed(0) : '-';
    const notOut = !b.isOut;
    return `<tr class="${notOut ? 'not-out' : ''}">
      <td>${b.name}${notOut ? ' <span class="not-out-label">*</span>' : ''}</td>
      <td>${b.runs}</td>
      <td>${b.ballsFaced}</td>
      <td>${b.fours}</td>
      <td>${b.sixes}</td>
      <td>${sr}</td>
    </tr>`;
  }).join('');

  return `
    <div class="scorecard-innings">
      <div class="scorecard-innings-header">${team.emoji} ${team.name}</div>
      <table class="scorecard-table">
        <thead><tr>
          <th>Batter</th><th>R</th><th>B</th>
          <th>4s</th><th>6s</th><th>SR</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${inn.extras > 0 ? `<div class="scorecard-footer"><span>Extras</span><span>${inn.extras}</span></div>` : ''}
      <div class="scorecard-total">
        <span>${formatOvers(inn.legalBalls)} ov</span>
        <span>${inn.totalRuns}/${inn.wickets}</span>
      </div>
    </div>`;
}

function bindResultButtons() {
  document.getElementById('btn-play-again').addEventListener('click', () => {
    resetMatchState();
    setupTossScreen();
    showScreen('screen-toss');
  });
  document.getElementById('btn-new-game').addEventListener('click', () => {
    resetGame();
    showScreen('screen-home');
  });
}

function bindQuitButtons() {
  document.querySelectorAll('.btn-quit').forEach(btn => {
    btn.addEventListener('click', () => showModal('modal-quit'));
  });
}

function bindModalButtons() {
  document.getElementById('btn-close-how-to-play').addEventListener('click', () => {
    hideModal('modal-how-to-play');
  });
  document.getElementById('btn-confirm-quit').addEventListener('click', () => {
    hideModal('modal-quit');
    resetGame();
    showScreen('screen-home');
  });
  document.getElementById('btn-cancel-quit').addEventListener('click', () => {
    hideModal('modal-quit');
  });
  // Close modals on overlay tap
  document.getElementById('modal-how-to-play').addEventListener('click', e => {
    if (e.target === e.currentTarget) hideModal('modal-how-to-play');
  });
  document.getElementById('modal-quit').addEventListener('click', e => {
    if (e.target === e.currentTarget) hideModal('modal-quit');
  });
}

// ============================================================
// TOSS SCREEN SETUP (logic implemented Session 4)
// ============================================================
function setupTossScreen() {
  const p = gameState.playerTeam;
  const c = gameState.computerTeam;
  document.getElementById('toss-teams').innerHTML = `
    <div>${p.emoji} <strong>${p.name}</strong></div>
    <div class="toss-vs">vs</div>
    <div>${c.emoji} <strong>${c.name}</strong></div>
  `;
  const coin = document.getElementById('coin');
  coin.classList.remove('flip-heads', 'flip-tails');
  document.getElementById('toss-result').innerHTML = '';
  document.getElementById('toss-call').classList.remove('hidden');
  document.getElementById('btn-heads').disabled = false;
  document.getElementById('btn-tails').disabled = false;
}

// ============================================================
// RESET
// ============================================================
function clearModuleState() {
  if (computerBallTimer) { clearTimeout(computerBallTimer); computerBallTimer = null; }
  ballLocked         = false;
  computerSpeed      = '1x';
  computerInningsIdx = 1;
  playerInningsIdx   = 0;
  for (const k in lastFlavourIndex) delete lastFlavourIndex[k];
}

function resetGame() {
  clearModuleState();
  gameState = {
    format: null, maxOvers: 0, maxWickets: 0,
    playerTeam: null, computerTeam: null,
    tossWinner: null, battingFirst: null,
    innings: [], result: null
  };
}

function resetMatchState() {
  // Same teams + format, fresh toss/innings
  clearModuleState();
  gameState.innings     = [];
  gameState.result      = null;
  gameState.tossWinner  = null;
  gameState.battingFirst = null;
}

// ============================================================
// START
// ============================================================
document.addEventListener('DOMContentLoaded', init);
