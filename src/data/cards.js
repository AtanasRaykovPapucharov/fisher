// Collectible "Angler cards". Bonuses are passive while the card is in your hand.
// bonus keys:
//   fight      – added to your attack roll in every fish fight
//   tension    – extra line tension you can survive
//   compFight  – fight bonus only during the marathon
//   king       – fight bonus only against the King
//   test:{stat:n} – bonus to stat tests (2d6 must be ≤ stat + bonus)
//   compWeight – multiplier added to fish weight during the marathon (0.1 = +10%)
// rarity: common | rare | epic | legendary
// art: illustration key from src/art/cardArt.js

export const CARDS = {
  brassHook: {
    type: 'mystery', rarity: 'epic', art: 'brassHook',
    name: { bg: 'Месинговата кукичка', en: 'The Brass Hook' },
    text: {
      bg: 'Стара ръчно изкована кукичка с гравирани инициали „Б.К.“. Някой я е пъхнал в подаръка ти.',
      en: 'An old hand-forged hook engraved with the initials “B.K.”. Someone slipped it into your present.'
    },
    bonus: { king: 2 },
    bonusText: { bg: '+2 в боя срещу Царя', en: '+2 when fighting the King' }
  },
  manual: {
    type: 'skill', rarity: 'common', art: 'manual',
    name: { bg: 'Упътването на макарата', en: 'The Reel Manual' },
    text: {
      bg: 'Скучно? Не! Тук пише как да настроиш фрикциона, така че влакното да не се къса.',
      en: 'Boring? No! It explains how to set the drag so your line never snaps.'
    },
    bonus: { tension: 1 },
    bonusText: { bg: '+1 издръжливост на влакното', en: '+1 line tension limit' }
  },
  firstFish: {
    type: 'memory', rarity: 'common', art: 'firstFish',
    name: { bg: 'Първата риба', en: 'First Fish' },
    text: {
      bg: 'Снимка с размазан костур и най-широката усмивка на света.',
      en: 'A blurry photo of a perch and the widest grin in the world.'
    },
    bonus: { test: { luck: 1 } },
    bonusText: { bg: '+1 на тестове за Късмет', en: '+1 to Luck tests' }
  },
  badge94: {
    type: 'mystery', rarity: 'rare', art: 'badge',
    name: { bg: 'Значката от ’94', en: 'The ’94 Badge' },
    text: {
      bg: '„Маратон Тиха вода 1994 – Отбор Вито & Боби“. Някой е надраскал имената с нож.',
      en: '“Quiet Water Marathon 1994 – Team Vito & Bobby”. Someone scratched the names out with a knife.'
    },
    bonus: {},
    bonusText: { bg: 'Улика', en: 'Clue' }
  },
  vitoStory: {
    type: 'mystery', rarity: 'rare', art: 'campfire',
    name: { bg: 'Историята на Вито', en: 'Vito’s Story' },
    text: {
      bg: '„Бяхме като братя с Боби. После дойде онази нощ на кантара…“',
      en: '“Bobby and I were like brothers. Then came that night at the weigh-in…”'
    },
    bonus: {},
    bonusText: { bg: 'Улика', en: 'Clue' }
  },
  palomar: {
    type: 'skill', rarity: 'rare', art: 'knot',
    name: { bg: 'Възелът Паломар', en: 'The Palomar Knot' },
    text: {
      bg: 'Прекарай двойно влакно през ухото, направи прост възел и прехвърли примката през кукичката. Един от най-здравите възли.',
      en: 'Double the line through the eye, tie an overhand knot, pass the loop over the hook. One of the strongest knots.'
    },
    bonus: { fight: 1 },
    bonusText: { bg: '+1 във всеки бой с риба', en: '+1 in every fish fight' }
  },
  castMaster: {
    type: 'skill', rarity: 'rare', art: 'cast',
    name: { bg: 'Майстор на замятането', en: 'Casting Master' },
    text: {
      bg: 'Сто хвърляния на ден към кофа в двора. Вече уцелваш капачка от 40 метра.',
      en: 'A hundred casts a day at a bucket in the yard. Now you hit a bottle cap at 40 metres.'
    },
    bonus: { test: { skill: 1 }, tension: 1 },
    bonusText: { bg: '+1 на Сръчност и +1 влакно', en: '+1 to Skill tests, +1 line tension' }
  },
  nightOwl: {
    type: 'skill', rarity: 'rare', art: 'owl',
    name: { bg: 'Нощна сова', en: 'Night Owl' },
    text: {
      bg: 'Научил си се да слушаш тишината. Вече различаваш плясък на шаран от скок на жаба.',
      en: 'You learned to listen to silence. You can tell a carp’s splash from a frog’s jump.'
    },
    bonus: { test: { patience: 1 }, tension: 1 },
    bonusText: { bg: '+1 на Търпение и +1 влакно', en: '+1 to Patience tests, +1 line tension' }
  },
  baitBook: {
    type: 'skill', rarity: 'rare', art: 'book',
    name: { bg: 'Бележник за стръв', en: 'Bait Notebook' },
    text: {
      bg: 'Таблици: коя стръв, при каква температура, за коя риба. Почеркът ти е ужасен, но работи.',
      en: 'Tables: which bait, at what temperature, for which fish. Your handwriting is awful, but it works.'
    },
    bonus: { compWeight: 0.1 },
    bonusText: { bg: '+10% тегло на маратона', en: '+10% weight in the marathon' }
  },
  goliathCap: {
    type: 'evidence', rarity: 'rare', art: 'cap',
    name: { bg: 'Червената шапка', en: 'The Red Cap' },
    text: {
      bg: 'Шапка с логото на отбор „ГОЛИАТ“, паднала до незаконната мрежа.',
      en: 'A cap with the “GOLIATH” team logo, dropped next to the illegal net.'
    },
    bonus: {},
    bonusText: { bg: 'Доказателство', en: 'Evidence' }
  },
  inspector: {
    type: 'evidence', rarity: 'rare', art: 'badgeCard',
    name: { bg: 'Визитката на инспектора', en: 'Inspector’s Card' },
    text: {
      bg: '„Мария Стоянова, рибен инспектор. Звънни ми по всяко време.“',
      en: '“Maria Stoyanova, fisheries inspector. Call me any time.”'
    },
    bonus: {},
    bonusText: { bg: 'Доказателство', en: 'Evidence' }
  },
  bottleMap: {
    type: 'mystery', rarity: 'epic', art: 'bottle',
    name: { bg: 'Картата в бутилката', en: 'Map in a Bottle' },
    text: {
      bg: '„Където старата върба пие вода, Царят спи.“ Отдолу – кръстче и буквата „Б.“',
      en: '“Where the old willow drinks the water, the King sleeps.” Below it – an X and the letter “B.”'
    },
    bonus: { king: 1 },
    bonusText: { bg: 'Отключва Старата върба, +1 срещу Царя', en: 'Unlocks the Old Willow, +1 vs the King' }
  },
  friendship: {
    type: 'memory', rarity: 'epic', art: 'hands',
    name: { bg: 'Старо приятелство', en: 'Old Friendship' },
    text: {
      bg: 'Две стари ръце се стиснаха след 30 години мълчание. Ти беше там.',
      en: 'Two old hands shook after 30 years of silence. You were there.'
    },
    bonus: { test: { luck: 1 }, compFight: 1 },
    bonusText: { bg: '+1 на тестове за Късмет, +1 бой на маратона', en: '+1 to Luck tests, +1 fight in the marathon' }
  },
  truth: {
    type: 'mystery', rarity: 'epic', art: 'scaleWeigh',
    name: { bg: 'Истината от ’94', en: 'The Truth of ’94' },
    text: {
      bg: 'Кирчо признава: видял Гошо Голиата до торбите с рибата в нощта преди кантара.',
      en: 'Kircho confesses: he saw Gosho “Goliath” by the fish sacks the night before the weigh-in.'
    },
    bonus: {},
    bonusText: { bg: 'Улика', en: 'Clue' }
  },
  bobbyRecipe: {
    type: 'skill', rarity: 'epic', art: 'boilie',
    name: { bg: 'Рецептата на Боби', en: 'Bobby’s Recipe' },
    text: {
      bg: 'Бойли с мед, смлян тигров орех и щипка канела. „Само за специални случаи.“',
      en: 'Boilies with honey, ground tiger nut and a pinch of cinnamon. “Only for special occasions.”'
    },
    bonus: { compWeight: 0.1, king: 1 },
    bonusText: { bg: '+10% тегло на маратона, +1 срещу Царя', en: '+10% weight in the marathon, +1 vs the King' }
  },
  logbook: {
    type: 'mystery', rarity: 'rare', art: 'ledger',
    name: { bg: 'Кантарната книга', en: 'The Weigh-in Book' },
    text: {
      bg: 'Страница от ’94 с поправени тегла – друго мастило, чужд почерк.',
      en: 'A page from ’94 with altered weights – different ink, a stranger’s hand.'
    },
    bonus: { test: { patience: 1 } },
    bonusText: { bg: '+1 на Търпение (детективски нюх)', en: '+1 to Patience tests (a detective’s nose)' }
  },
  nikiPromise: {
    type: 'evidence', rarity: 'epic', art: 'promise',
    name: { bg: 'Обещанието на Ники', en: 'Niki’s Promise' },
    text: {
      bg: '„Ти ми спаси живота. Когато дойде моментът, ще кажа истината.“',
      en: '“You saved my life. When the time comes, I’ll tell the truth.”'
    },
    bonus: { test: { luck: 1 } },
    bonusText: { bg: 'Свидетел · +1 на тестове за Късмет', en: 'Witness · +1 to Luck tests' }
  },
  nikiMap: {
    type: 'skill', rarity: 'epic', art: 'depthMap',
    name: { bg: 'Картата на дъното', en: 'The Bottom Map' },
    text: {
      bg: 'Чакълести гърбици, коренища и ямата, в която шараните спят – начертано на ръка.',
      en: 'Gravel bars, roots and the hollow where the carp sleep – drawn by hand.'
    },
    bonus: { compFight: 1, compWeight: 0.1 },
    bonusText: { bg: '+1 бой и +10% тегло на маратона', en: '+1 fight & +10% weight in the marathon' }
  },
  swapPhoto: {
    type: 'evidence', rarity: 'epic', art: 'nightPhoto',
    name: { bg: 'Снимката в 3:04', en: 'The 3:04 Photo' },
    text: {
      bg: 'Зърнеста нощна снимка: червена шапка, лодка без светлини и торба, пълна с шарани.',
      en: 'A grainy night shot: a red cap, a boat with no lights and a sack full of carp.'
    },
    bonus: {},
    bonusText: { bg: 'Доказателство', en: 'Evidence' }
  },
  vitoHook: {
    type: 'legend', rarity: 'legendary', art: 'twinHooks',
    name: { bg: 'Кукичката на Вито', en: 'Vito’s Hook' },
    text: {
      bg: 'Тридесет години в устата на Царя. Сега двете месингови кукички отново са заедно.',
      en: 'Thirty years in the King’s mouth. Now the two brass hooks are together again.'
    },
    bonus: {},
    bonusText: { bg: 'Легенда', en: 'Legend' }
  },
  kingScale: {
    type: 'legend', rarity: 'legendary', art: 'crownScale',
    name: { bg: 'Люспата на Царя', en: 'The King’s Scale' },
    text: {
      bg: 'Една огледална люспа, останала на дюшека. Царят е свободен – и помни.',
      en: 'One mirror scale left on the mat. The King swims free – and remembers.'
    },
    bonus: {},
    bonusText: { bg: 'Легенда', en: 'Legend' }
  },
  silverCarp: {
    type: 'legend', rarity: 'legendary', art: 'trophy',
    name: { bg: 'Сребърният шаран', en: 'The Silver Carp' },
    text: {
      bg: 'Трофеят на шампиона от Маратон Тиха вода.',
      en: 'The champion’s trophy of the Quiet Water Marathon.'
    },
    bonus: {},
    bonusText: { bg: 'Трофей', en: 'Trophy' }
  }
}

export const CARD_ORDER = Object.keys(CARDS)
