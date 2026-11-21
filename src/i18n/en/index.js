export default {
  app: {
    title: 'The Angler – King of Quiet Water',
    short: 'The Angler',
    subtitle: 'King of Quiet Water',
    description: 'A fishing gamebook: dice, cards, choices, a mystery and a 100-hour marathon.'
  },
  nav: {
    home: 'Home',
    play: 'Play',
    rules: 'Rules',
    tackle: 'Tackle',
    fish: 'Fish',
    tips: 'Tips',
    cards: 'Cards',
    sheet: 'Journal',
    language: 'Language',
    more: 'More'
  },
  home: {
    kicker: 'A fishing gamebook',
    tagline: 'A rod for your birthday. A neighbour with a secret. A legendary carp. And 100 hours that will change everything.',
    start: 'Start the adventure',
    continue: 'Continue from § {n}',
    newGame: 'New game',
    confirmNewTitle: 'New game?',
    confirmNew: 'Your current progress will be erased. Cards in your collection stay.',
    howTitle: 'What awaits you',
    features: {
      dice: 'Dice and tests of Skill, Patience and Luck',
      fight: 'Fish fights – reel in or give line before it snaps',
      cards: 'Collectible cards with bonuses and clues',
      mystery: 'A 30-year-old mystery',
      marathon: 'A 100-hour marathon with a peg draw, events and final standings',
      guide: 'An illustrated guide to tackle, fish and angling tips'
    },
    guideTitle: 'The Angler’s Handbook',
    guideText: 'Browse hooks, reels, floats, weights, lures and baits – illustrated, with tips.'
  },
  stats: {
    skill: 'Skill',
    patience: 'Patience',
    luck: 'Luck',
    energy: 'Energy',
    coins: 'Money',
    hours: 'Hour',
    hoursShort: 'h',
    skillDesc: 'Casting, striking, fighting fish.',
    patienceDesc: 'Waiting, focus, calm.',
    luckDesc: 'Fate. Every Luck test lowers it by 1.',
    energyDesc: 'Stamina. You lose it to fatigue and fighting big fish.'
  },
  newGame: {
    title: 'Create your angler',
    intro: 'Roll the dice to set your abilities. You may re-roll up to 3 times.',
    nameLabel: 'What’s your name?',
    defaultName: 'Alex',
    roll: 'Roll the dice',
    reroll: 'Re-roll ({n})',
    start: 'To § 1',
    formula: 'Skill, Patience and Luck = 1 die + 6 · Energy = 2 dice + 12'
  },
  play: {
    chapter: 'Chapter {n}',
    section: '§ {n}',
    whatNow: 'What do you do?',
    continue: 'Continue',
    requires: 'Requires: {what}',
    locked: 'Locked',
    tipTitle: 'Vito’s advice',
    gearTitle: 'Tackle in this scene',
    noGameTitle: 'No angler yet',
    noGameText: 'Create your hero to begin the story.',
    create: 'Create angler',
    history: 'Story so far',
    marathon: 'Marathon',
    newCard: 'New card!',
    gained: 'Gained',
    lost: 'Lost',
    toEnding: 'See the results'
  },
  test: {
    title: 'Test: {stat}',
    rule: 'Roll 2 dice. Success if the total is ≤ {target}.',
    roll: 'Roll',
    success: 'Success!',
    fail: 'Failure',
    luckSpent: 'Your Luck drops by 1.',
    bonus: 'bonus'
  },
  fight: {
    title: 'Fish fight',
    hooked: 'You hooked a {fish}!',
    hookedUnknown: 'Something huge is on the line!',
    you: 'You',
    fish: 'Fish',
    tension: 'Line tension',
    stamina: 'Fish stamina',
    reel: 'Reel in!',
    reelHint: '2 dice + Skill vs 2 dice + fish Strength',
    give: 'Give line',
    giveHint: '−2 tension, but the fish rests (+1)',
    roundWin: 'You gain line! The fish is tiring.',
    roundLose: 'The fish pulls! The line tightens (−1 Energy).',
    roundTie: 'Equal strength – the fish is tiring.',
    gave: 'You give line. The tension eases.',
    landed: '{fish} landed!',
    weight: '{kg} kg',
    counts: 'Counts in the marathon',
    notCounts: 'Doesn’t count in the marathon',
    snapped: 'The line snapped!',
    exhausted: 'You’re too tired to hold the rod…',
    escaped: 'The fish slipped off at the bank!',
    netCheck: 'No landing net! Test your Luck to land the big fish by hand.',
    netTry: 'Try by hand',
    continue: 'Continue',
    attack: 'Your pull',
    defense: 'The fish',
    bonuses: 'Bonuses',
    strength: 'Strength',
    legendary: 'LEGENDARY FISH',
    release: 'Released back into the water'
  },
  event: {
    title: 'Event card',
    draw: 'Draw a card',
    protected: 'Your gear protects you!'
  },
  peg: {
    title: 'Peg draw',
    pick: 'Pick one of the cards',
    choose: 'Choose peg 7 using Bobby’s map',
    result: 'Your peg:'
  },
  shop: {
    title: 'Kircho’s shop',
    coins: 'Money: {n}',
    buy: 'Buy',
    owned: 'Owned',
    notEnough: 'Not enough money',
    price: '{n} lv'
  },
  cards: {
    title: 'Angler cards',
    intro: 'Cards in your hand give bonuses. Every card you find stays in your collection forever – even in a new game.',
    hand: 'In hand',
    collection: 'Collection',
    found: 'Found: {n} of {total}',
    unknown: 'Undiscovered card',
    emptyHand: 'No cards yet. Start a game!',
    types: {
      mystery: 'Mystery',
      skill: 'Skill',
      memory: 'Memory',
      evidence: 'Evidence',
      legend: 'Legend'
    },
    rarity: {
      common: 'Common',
      rare: 'Rare',
      epic: 'Epic',
      legendary: 'Legendary'
    }
  },
  sheet: {
    title: 'Angler’s journal',
    stats: 'Abilities',
    items: 'Gear',
    use: 'Use',
    catches: 'Catch log',
    noCatches: 'Nothing caught yet.',
    score: 'Marathon: {kg} kg',
    total: 'Total: {n} fish',
    hour: 'hour {h}',
    noItems: 'Your backpack is empty.',
    bonuses: 'Active bonuses',
    fightBonus: 'Fight: +{n}',
    tensionMax: 'Line tension limit: {n}',
    peg: 'Peg'
  },
  ending: {
    title: 'The finale',
    yourScore: 'Your marathon catch',
    standings: 'Standings',
    team: 'Team',
    dq: 'Disqualified',
    yourTeam: 'Vito & {name}',
    place: '{n}. place',
    playAgain: 'Play again',
    viewCards: 'My collection',
    fishCaught: 'Fish caught',
    king: 'The King'
  },
  tackle: {
    title: 'Handbook: tackle',
    intro: 'Everything an angler carries – illustrated, with tips from Uncle Vito.',
    all: 'All',
    spec: 'Specs',
    tips: 'Tips',
    search: 'Search…'
  },
  fish: {
    title: 'Fish atlas',
    intro: 'The fish of Quiet Water. Their Strength and Stamina are their in-game stats.',
    bait: 'Bait',
    when: 'When',
    strength: 'Strength',
    stamina: 'Stamina',
    weight: 'Weight',
    counts: 'Counts in the marathon',
    secret: 'Secret fish',
    secretText: 'People have whispered about it for 30 years. Catch it to reveal it.'
  },
  tips: {
    title: 'Vito’s advice',
    intro: 'Real know-how for real anglers – from your first hook to the marathon.'
  },
  rules: {
    title: 'Game rules'
  },
  common: {
    close: 'Close',
    back: 'Back',
    yes: 'Yes',
    no: 'No',
    cancel: 'Cancel',
    learnMore: 'Learn more',
    kg: 'kg',
    open: 'Open',
    notFound: 'No fish here…',
    goHome: 'Back home'
  }
}
