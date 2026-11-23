// Marathon event deck. One card is drawn at certain hours.
// effects: same format as story effects (see store/game.js -> applyEffects)
// guard: if the condition is met, guard.effects / guard.text are used instead
//        (protect: an item that protects from this event id also triggers the guard)

export const EVENTS = {
  storm: {
    icon: 'thunderstorm', tone: 'bad',
    name: { bg: 'Лятна буря', en: 'Summer Storm' },
    text: { bg: 'Небето почернява за минути. Вятърът изтръгва колчетата, дъждът шиба. Цяла нощ държиш палатката с ръце.', en: 'The sky turns black in minutes. The wind rips out tent pegs and rain lashes down. You hold the tent all night.' },
    effects: [{ energy: -3 }],
    guard: { protect: true, text: { bg: 'Бивакът стои като скала. Слушаш дъжда на сухо и дори подремваш.', en: 'Your bivvy stands like a rock. You listen to the rain, dry, and even nap.' }, effects: [{ energy: 1 }] }
  },
  heron: {
    icon: 'flutter_dash', tone: 'bad',
    name: { bg: 'Чаплата-крадла', en: 'The Thieving Heron' },
    text: { bg: 'Докато се обръщаш, сива чапла отмъква половината ти стръв. Следващата риба ще е по-трудна.', en: 'While you look away, a grey heron steals half your bait. The next fish will be harder.' },
    effects: [{ nextFight: -1 }]
  },
  bream: {
    icon: 'waves', tone: 'neutral',
    name: { bg: 'Ято платики', en: 'A Shoal of Bream' },
    text: { bg: 'Пасаж платики окупира мястото ти. Вадиш три подред – слузести, тежки и… не се броят.', en: 'A shoal of bream takes over your swim. You land three in a row – slimy, heavy and… they don’t count.' },
    effects: [{ energy: -1 }, { logFish: 'bream' }]
  },
  homeFood: {
    icon: 'bakery_dining', tone: 'good',
    name: { bg: 'Баница от леля Роза', en: 'Aunt Rosa’s Banitsa' },
    text: { bg: 'Леля Роза, жената на Вито, идва с топла баница и айрян. Светът отново е хубав.', en: 'Aunt Rosa, Vito’s wife, brings warm banitsa and ayran. The world is good again.' },
    effects: [{ energy: 4 }]
  },
  fog: {
    icon: 'cloud', tone: 'good',
    name: { bg: 'Мъгла', en: 'Fog' },
    text: { bg: 'Гъста мъгла легна над водата. В мъглата шараните стават смели.', en: 'A thick fog settles on the water. In the fog the carp get bold.' },
    effects: [{ nextFight: 1 }]
  },
  mosquito: {
    icon: 'pest_control', tone: 'bad',
    name: { bg: 'Нашествие на комари', en: 'Mosquito Invasion' },
    text: { bg: 'Облак комари те атакува на свечеряване. Не можеш да мигнеш.', en: 'A cloud of mosquitoes attacks at dusk. You can’t sleep a wink.' },
    effects: [{ energy: -2 }],
    guard: { protect: true, text: { bg: 'Включваш челника на червено и го закачаш настрани – комарите се събират около него, не около теб.', en: 'You set your head torch to red and hang it away from you – the mosquitoes swarm it, not you.' }, effects: [] }
  },
  otter: {
    icon: 'pets', tone: 'good',
    name: { bg: 'Видрата', en: 'The Otter' },
    text: { bg: 'На разсъмване видра минава покрай брега и те поглежда. Вито шепне: „Добра поличба.“', en: 'At dawn an otter swims past and looks at you. Vito whispers: “A good omen.”' },
    effects: [{ luck: 1 }]
  },
  frenzy: {
    icon: 'local_fire_department', tone: 'good',
    name: { bg: 'Хранително безумие', en: 'Feeding Frenzy' },
    text: { bg: 'Водата над захранката ти кипи от мехурчета. Големите са дошли!', en: 'The water over your bait bubbles like soup. The big ones are here!' },
    effects: [{ nextWeight: 0.3 }]
  },
  vitoTale: {
    icon: 'local_fire_department', tone: 'good',
    name: { bg: 'Приказки край огъня', en: 'Tales by the Fire' },
    text: { bg: 'Вито разказва как през ’79 е хванал щука с голи ръце. Смееш се до сълзи и умората изчезва.', en: 'Vito tells how in ’79 he caught a pike with his bare hands. You laugh till you cry and the tiredness melts away.' },
    effects: [{ luck: 1 }, { energy: 1 }]
  },
  heat: {
    icon: 'wb_sunny', tone: 'bad',
    name: { bg: 'Жега', en: 'Heatwave' },
    text: { bg: '38 градуса на сянка. Рибите са мързеливи, а ти – още повече.', en: '38 degrees in the shade. The fish are lazy, and so are you.' },
    effects: [{ energy: -2 }, { nextFight: -1 }]
  },
  darkness: {
    icon: 'dark_mode', tone: 'bad',
    name: { bg: 'Безлунна нощ', en: 'Moonless Night' },
    text: { bg: 'Тъмно като в рог. Препъваш се в кофата и разсипваш стръвта.', en: 'Pitch dark. You trip over the bucket and spill your bait.' },
    effects: [{ energy: -1 }, { nextFight: -1 }],
    guard: { protect: true, text: { bg: 'Челникът свети меко в червено. Всичко е подредено и под ръка.', en: 'Your head torch glows a soft red. Everything is tidy and within reach.' }, effects: [] }
  },
  shootingStar: {
    icon: 'auto_awesome', tone: 'good',
    name: { bg: 'Падаща звезда', en: 'Shooting Star' },
    text: { bg: 'Ярка следа прорязва небето над върбата. Вито шепне: „Пожелай си нещо. Но не го казвай на глас.“', en: 'A bright streak cuts the sky above the willow. Vito whispers: “Make a wish. But don’t say it out loud.”' },
    effects: [{ luck: 1 }]
  },
  swans: {
    icon: 'water', tone: 'good',
    name: { bg: 'Семейство лебеди', en: 'A Family of Swans' },
    text: { bg: 'Два лебеда и пет сиви малки минават покрай въдиците. Сядаш и просто гледаш. Умът ти се успокоява.', en: 'Two swans and five grey cygnets glide past your rods. You sit and simply watch. Your mind goes still.' },
    effects: [{ patience: 1 }, { energy: 1 }]
  },
  snag: {
    icon: 'park', tone: 'bad',
    name: { bg: 'Закачка', en: 'Snag' },
    text: { bg: 'Нещо голямо взима стръвта и се забива в потопен клон. Влакното скърца. Губиш монтажа и половин час.', en: 'Something big grabs the bait and dives into a sunken branch. The line creaks. You lose the rig and half an hour.' },
    effects: [{ nextFight: -1 }, { energy: -1 }],
    guard: { protect: true, text: { bg: 'Здравото влакно 0,35 издържа! Рибата се откачи, но монтажът е цял.', en: 'The strong 0.35 line holds! The fish came off, but your rig is intact.' }, effects: [] }
  },
  bobbyVisit: {
    icon: 'volunteer_activism', tone: 'good',
    name: { bg: 'Гост на брега', en: 'A Visitor' },
    text: { bg: 'Кирчо от магазина донася термос чай и стара кутия с куки „за късмет“.', en: 'Kircho from the shop brings a thermos of tea and an old box of hooks “for luck”.' },
    effects: [{ energy: 2 }],
    guard: { if: { card: 'friendship' }, text: { bg: 'Боби идва с торба от тайните си бойли: „Сложи от тези. Царят ги помни.“', en: 'Bobby arrives with a bag of his secret boilies: “Use these. The King remembers them.”' }, effects: [{ nextFight: 2 }, { energy: 1 }] }
  }
}

export const EVENT_ORDER = Object.keys(EVENTS)
