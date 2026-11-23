/*
 * STORY – "Рибаря: Царят на Тиха вода" / "The Angler: King of Quiet Water"
 *
 * Section schema
 *  id        – string id (shown as § number)
 *  chapter   – chapter number (see CHAPTERS)
 *  title     – { bg, en }
 *  art       – { time, parts[] }  -> rendered by src/art/sceneArt.js
 *  text      – array of paragraphs { bg, en, if? }  ({name} is replaced by the hero name)
 *  onEnter   – effects applied once per playthrough when the section is first entered
 *  tip       – id from tips.js shown as "Vito's advice"
 *  tackle    – tackle ids linked as "gear in this scene"
 *  steps     – sequential interactive steps: test | fight | event | peg | shop
 *  choices   – { to, label, if?, effects?, test? }
 *  ending    – final section
 *
 * Effects: {skill|patience|luck|energy: n} {card} {item} {removeItem} {flag} {coins}
 *          {hours} {compStart} {restore:'energy'} {nextFight} {nextWeight} {logFish} {uncount} {peg}
 * Conditions: {card} {item} {flag} {notFlag} {itemBonus} {notItemBonus} {any:[...]} {all:[...]}
 */

const L = (bg, en) => ({ bg, en })
const P = (bg, en, cond) => (cond ? { bg, en, if: cond } : { bg, en })

export const CHAPTERS = {
  1: L('Подаръкът', 'The Gift'),
  2: L('Първата зора', 'First Light'),
  3: L('Тайната на Тиха вода', 'The Secret of Quiet Water'),
  4: L('Старите приятели', 'Old Friends'),
  5: L('100 часа', '100 Hours')
}

// three starter kits offered in §4 and §5
const KIT_CHOICES = [
  { to: '6', item: 'floatKit', label: L('Плувка и бели червеи – класиката', 'Float and maggots – the classic') },
  { to: '6', item: 'feederKit', label: L('Фидер с хранилка и царевица', 'Feeder with groundbait and corn') },
  { to: '6', item: 'spinKit', label: L('Спининг с воблер – ще гоня хищници', 'Lure rod with a crankbait – I’ll hunt predators') }
].map(c => ({ to: c.to, label: c.label, effects: [{ item: c.item }] }))

// three training paths offered in §18 and §19
const TRAINING_CHOICES = [
  { to: '20', label: L('Хвърляния в двора всеки ден (Сръчност)', 'Casting in the yard every day (Skill)'), effects: [{ skill: 1 }, { card: 'castMaster' }] },
  { to: '20', label: L('Нощни седенки край водата (Търпение)', 'Night sessions by the water (Patience)'), effects: [{ patience: 1 }, { card: 'nightOwl' }] },
  { to: '20', label: L('Изучаване на стръвта (бележник)', 'Studying baits (notebook)'), effects: [{ card: 'baitBook' }] }
]

export const STORY = {
  // ======================= CHAPTER 1 – THE GIFT =======================
  1: {
    chapter: 1,
    title: L('Четиринадесет', 'Fourteen'),
    art: { time: 'indoor', parts: ['room', 'gift', 'envelope'] },
    text: [
      P('Днес навършваш четиринадесет. На масата има торта с кривичко изписано „Честит рожден ден, {name}!“ и дълга, тясна кутия, увита в синя хартия.',
        'Today you turn fourteen. On the table there is a cake with a wonky “Happy Birthday, {name}!” and a long, narrow box wrapped in blue paper.'),
      P('Разкъсваш хартията. Вътре – телескопична въдица 3,6 метра и блестяща безинерционна макара. Татко се усмихва: „Купихме я от магазина на Кирчо. Каза, че е точно за начинаещ.“',
        'You tear the paper. Inside – a 3.6-metre telescopic rod and a shiny spinning reel. Dad smiles: “We got it at Kircho’s shop. He said it’s perfect for a beginner.”'),
      P('Тогава забелязваш още нещо – пожълтял плик, пъхнат между колената на въдицата. Без подател. Вътре има ръчно изкована месингова кукичка и бележка с изящен почерк: „За онзи, който ще хване Царя. Тиха вода помни.“',
        'Then you notice something else – a yellowed envelope tucked between the rod sections. No sender. Inside is a hand-forged brass hook and a note in elegant handwriting: “For the one who will catch the King. Quiet Water remembers.”'),
      P('Мама и татко се споглеждат. Нито един от тях не е слагал плик.',
        'Mum and Dad exchange a look. Neither of them put an envelope in the box.')
    ],
    onEnter: [{ card: 'brassHook' }],
    tackle: ['rod_tele', 'reel_spin'],
    choices: [
      { to: '2', label: L('Прескочи оградата при чичо Вито – той е рибарят на улицата', 'Hop the fence to Uncle Vito’s – he’s the angler on the street') },
      { to: '3', label: L('Първо прочети упътването на макарата', 'Read the reel’s manual first') }
    ]
  },
  2: {
    chapter: 1,
    title: L('Дворът с лодката', 'The Yard with the Boat'),
    art: { time: 'day', parts: ['yard', 'boat', 'vito', 'hero'] },
    text: [
      P('Чичо Вито е на седемдесет, с вечния си каскет на главата и ръце като корени на върба. В двора му има обърната дървена лодка, която той стърже с шкурка от години.',
        'Uncle Vito is seventy, with a cap that never leaves his head and hands like willow roots. In his yard lies an upturned wooden boat he has been sanding for years.'),
      P('„Еха, въдица! Значи вече си рибар“, смее се той. После погледът му пада върху месинговата кукичка в дланта ти. Смехът угасва. Шкурката пада в тревата.',
        '“Whoa, a rod! So you’re an angler now,” he laughs. Then his eyes fall on the brass hook in your palm. The laughter dies. The sandpaper drops into the grass.'),
      P('„Откъде… откъде имаш това?“ – гласът му е тих и дрезгав.',
        '“Where… where did you get that?” His voice is quiet and hoarse.')
    ],
    choices: [
      { to: '4', label: L('Кажи му истината за плика', 'Tell him the truth about the envelope') },
      { to: '5', label: L('Скрий кукичката: „Намерих я на улицата“', 'Hide the hook: “Found it in the street”'), effects: [{ flag: 'hidHook' }] }
    ]
  },
  3: {
    chapter: 1,
    title: L('Упътването', 'The Manual'),
    art: { time: 'indoor', parts: ['room', 'manual'] },
    text: [
      P('Всички останали отварят подаръци, а ти четеш упътване. Но се оказва интересно! Една страница е посветена на „фрикциона“ – малкото колелце отпред на макарата.',
        'Everyone else is opening presents and you’re reading a manual. But it turns out to be interesting! One page is all about the “drag” – the little knob at the front of the reel.'),
      P('Фрикционът е спирачка: когато рибата тегли по-силно, отколкото влакното издържа, шпулата се завърта и отпуска. Без него голямата риба просто къса влакното. Въртиш колелцето, дърпаш влакното с ръка и слушаш как макарата тихо цвърчи. Звучи като обещание.',
        'The drag is a brake: when a fish pulls harder than the line can take, the spool turns and gives line. Without it a big fish simply snaps the line. You turn the knob, pull the line by hand and listen to the reel’s soft buzz. It sounds like a promise.')
    ],
    onEnter: [{ card: 'manual' }],
    tip: 'drag',
    tackle: ['reel_spin', 'line_mono'],
    choices: [
      { to: '2', label: L('Сега вече – при чичо Вито!', 'Now – off to Uncle Vito’s!') }
    ]
  },
  4: {
    chapter: 1,
    title: L('Инициалите', 'The Initials'),
    art: { time: 'dusk', parts: ['yard', 'vito', 'hero'] },
    text: [
      P('Разказваш му всичко. Вито взима кукичката, обръща я към светлината и прокарва палец по гравираните букви „Б.К.“',
        'You tell him everything. Vito takes the hook, turns it to the light and runs his thumb over the engraved letters “B.K.”'),
      P('„Две такива кукички изковахме с един човек, когато бяхме на твоите години. Една за него, една за мен. Мислех, че неговата отдавна е на дъното на язовира.“ Той замълчава дълго. „Някои истории не са за рожден ден.“',
        '“A friend and I forged two hooks like this when we were your age. One for him, one for me. I thought his was long gone at the bottom of the reservoir.” He is silent for a long time. “Some stories aren’t for birthdays.”'),
      P('После се изправя и почти се усмихва: „Утре в пет сутринта. Язовир Тиха вода. Ако ще ловиш, ще ловиш както трябва. Избери си такъми.“',
        'Then he straightens up and almost smiles: “Tomorrow, five in the morning. Quiet Water reservoir. If you’re going to fish, you’ll fish properly. Choose your tackle.”')
    ],
    choices: KIT_CHOICES
  },
  5: {
    chapter: 1,
    title: L('Тайна за тайна', 'A Secret for a Secret'),
    art: { time: 'dusk', parts: ['yard', 'vito', 'hero'] },
    text: [
      P('„На улицата, а?“ Вито те гледа над очилата. Знае, че лъжеш, и ти знаеш, че той знае. Но не настоява.',
        '“In the street, eh?” Vito looks at you over his glasses. He knows you’re lying, and you know he knows. But he doesn’t push.'),
      P('„Добре. Всеки рибар има право на тайни. Аз имам предостатъчно.“ Връща се към лодката, но ръцете му треперят. „Утре в пет. Тиха вода. Избери си такъми – и си вземи яке, сутрин е студено.“',
        '“Fine. Every angler’s entitled to secrets. I’ve got plenty myself.” He turns back to the boat, but his hands are shaking. “Tomorrow at five. Quiet Water. Choose your tackle – and bring a jacket, mornings are cold.”')
    ],
    choices: KIT_CHOICES
  },

  // ======================= CHAPTER 2 – FIRST LIGHT =======================
  6: {
    chapter: 2,
    title: L('Мъгла над водата', 'Mist on the Water'),
    art: { time: 'dawn', parts: ['mist', 'reeds', 'vito', 'hero', 'float'] },
    text: [
      P('Тиха вода оправдава името си. Мъглата лежи като памук над огледалната повърхност, а някъде в тръстиката крякат жаби. Въздухът мирише на тиня, мента и нещо ново.',
        'Quiet Water lives up to its name. Mist lies like cotton on the mirror-flat surface, and frogs croak somewhere in the reeds. The air smells of mud, mint and something new.'),
      P('Вито ти показва как да измериш дълбочината с малка тежест-сонда, как да натовариш плувката със сачми, така че да стърчи само оранжевият ѝ връх. „Рибата не е глупава. Ти трябва да си по-търпелив от нея.“',
        'Vito shows you how to plumb the depth with a small plummet and how to shot the float so only its orange tip shows. “Fish aren’t stupid. You just have to be more patient than they are.”'),
      P('Хвърляш. Плувката цопва, изправя се… и нищо. Минута. Пет. Петнадесет. Комар каца на носа ти.',
        'You cast. The float plops, stands up… and nothing. A minute. Five. Fifteen. A mosquito lands on your nose.')
    ],
    tip: 'depth',
    tackle: ['float_waggler', 'sinker_split', 'hook_single'],
    steps: [
      { type: 'test', stat: 'patience', success: '7', fail: '8', label: L('Устоиш ли на изкушението да изтеглиш и хвърлиш пак?', 'Can you resist reeling in and casting again?') }
    ]
  },
  7: {
    chapter: 2,
    title: L('Плувката потъна!', 'The Float Goes Under!'),
    art: { time: 'dawn', parts: ['mist', 'reeds', 'floatDip', 'heroRod'] },
    text: [
      P('Плувката трепва. Още веднъж. После изчезва под водата, сякаш някой я е дръпнал с конец.',
        'The float trembles. Once more. Then it vanishes as if someone yanked it on a string.'),
      P('„Сега!“ – изсъсква Вито. Вдигаш въдицата и върхът се огъва, живо и непокорно. Нещо там долу се бори!',
        '“Now!” Vito hisses. You lift the rod and the tip bends, alive and stubborn. Something down there is fighting!')
    ],
    tip: 'bite',
    steps: [
      { type: 'fight', fish: 'perch', win: '9', lose: '10' }
    ]
  },
  8: {
    chapter: 2,
    title: L('Брадата', 'The Bird’s Nest'),
    art: { time: 'dawn', parts: ['mist', 'reeds', 'vito', 'tangle'] },
    text: [
      P('Не издържаш. Изтегляш, хвърляш рязко… и макарата изплюва кълбо влакно, оплетено като брада на джудже.',
        'You can’t stand it. You reel in, cast hard… and the reel spits out a ball of line knotted like a dwarf’s beard.'),
      P('Вито се смее толкова силно, че една чапла отлита уплашена. После сяда до теб и търпеливо разплитате възела цели двадесет минути. „Видя ли? Рибата никъде не бяга. Само ние бързаме.“',
        'Vito laughs so hard a heron takes off. Then he sits beside you and you patiently untangle it for twenty whole minutes. “See? The fish aren’t going anywhere. Only we’re in a hurry.”'),
      P('Хвърляш отново – спокойно, като този път спираш влакното с пръст в края на полета. Плувката застава идеално.',
        'You cast again – calmly, feathering the line with your finger at the end of the cast. The float settles perfectly.')
    ],
    onEnter: [{ energy: -1 }],
    tip: 'tangle',
    choices: [
      { to: '7', label: L('Чакай… плувката мръдна!', 'Wait… the float moved!') }
    ]
  },
  9: {
    chapter: 2,
    title: L('Първата риба', 'First Fish'),
    art: { time: 'day', parts: ['reeds', 'hero', 'vito', 'smallFish'] },
    text: [
      P('Ивичест костур с огнено-червени перки пляска в дланта ти. Не е голям – колкото дланта ти. Но е твой. ТВОЯТ първи.',
        'A striped perch with fiery red fins flaps in your palm. It’s not big – about the size of your hand. But it’s yours. YOUR first.'),
      P('Вито прави снимка с телефона си, който държи като тухла. „Намокри си ръцете, преди да пипаш рибата. Слузта е нейната броня.“',
        'Vito takes a photo with his phone, which he holds like a brick. “Wet your hands before you touch it. Its slime is its armour.”'),
      P('Сега какво – пускаш ли го или го взимаш за котката на леля Роза?',
        'Now what – do you let it go, or take it home for Aunt Rosa’s cat?')
    ],
    onEnter: [{ card: 'firstFish' }],
    tip: 'release',
    tackle: ['acc_disgorger'],
    choices: [
      { to: '11', label: L('Пусни го – нека порасне', 'Let it go – let it grow'), effects: [{ luck: 1 }, { flag: 'released' }] },
      { to: '11', label: L('Вземи го за котката', 'Keep it for the cat'), effects: [{ flag: 'keptFirst' }] }
    ]
  },
  10: {
    chapter: 2,
    title: L('Онази, която избяга', 'The One That Got Away'),
    art: { time: 'day', parts: ['reeds', 'hero', 'vito', 'splash'] },
    text: [
      P('Точно до брега рибата прави последен скок, кукичката изхвърча и влакното увисва. Остава само кръг по водата.',
        'Right at the bank the fish makes a last leap, the hook flies free and the line goes slack. Only a ring on the water remains.'),
      P('„Всеки рибар помни първата, която му е избягала“, казва Вито и те потупва по рамото. „Помни я и ти. Тя ще те учи цял живот.“ Странно, но вече не си ядосан. Искаш само да хвърлиш отново.',
        '“Every angler remembers the first one that got away,” Vito says, patting your shoulder. “Remember it too. It’ll teach you all your life.” Strangely, you’re not angry anymore. You just want to cast again.')
    ],
    onEnter: [{ patience: 1 }],
    tip: 'landing',
    choices: [
      { to: '11', label: L('Хвърли отново', 'Cast again') }
    ]
  },
  11: {
    chapter: 2,
    title: L('Човекът със зеленото палто', 'The Man in the Green Coat'),
    art: { time: 'day', parts: ['farBank', 'stranger', 'reeds', 'vito'] },
    text: [
      P('Към обяд забелязваш фигура на отсрещния бряг – висок мъж в дълго зелено палто, въпреки жегата. Гледа към вас с бинокъл.',
        'Around noon you spot a figure on the far bank – a tall man in a long green coat, despite the heat. He’s watching you through binoculars.'),
      P('Вито също го вижда. Челюстта му се стяга. „Лови си рибата, момче“, казва той прекалено бързо. Но мъжът не помръдва – стои като чапла и гледа.',
        'Vito sees him too. His jaw tightens. “Mind your fishing, kid,” he says, a bit too quickly. But the man doesn’t move – he stands like a heron, watching.')
    ],
    choices: [
      { to: '12', label: L('Заобиколи язовира и виж кой е', 'Walk round the reservoir to see who it is') },
      { to: '13', label: L('Попитай Вито направо', 'Ask Vito straight out') },
      { to: '14', label: L('Не е твоя работа – лови риба', 'None of your business – keep fishing') }
    ]
  },
  12: {
    chapter: 2,
    title: L('Пейката на отсрещния бряг', 'The Bench on the Far Bank'),
    art: { time: 'day', parts: ['farBank', 'bench', 'badgeGlint'] },
    text: [
      P('Когато стигаш до отсрещния бряг, мъжът вече е изчезнал. На старата пейка има само отпечатъци от гумени ботуши и забравена метална чашка от термос с надраскани букви „Б.К.“',
        'By the time you reach the far bank, the man is gone. On the old bench there are only rubber-boot prints and a forgotten metal thermos cup with “B.K.” scratched on it.'),
      P('Под пейката проблясва нещо. Значка: „Маратон Тиха вода 1994 – Отбор Вито & Боби“. Някой е издраскал имената с нож, но още се четат.',
        'Something glints under the bench. A badge: “Quiet Water Marathon 1994 – Team Vito & Bobby”. Someone has scratched out the names with a knife, but you can still read them.')
    ],
    onEnter: [{ card: 'badge94' }],
    choices: [
      { to: '14', label: L('Прибери значката и се върни при Вито', 'Pocket the badge and go back to Vito') }
    ]
  },
  13: {
    chapter: 2,
    title: L('Половин история', 'Half a Story'),
    art: { time: 'day', parts: ['reeds', 'vito', 'hero', 'float'] },
    text: [
      P('Вито дълго гледа плувката си. „Казва се Борислав. Боби. Бяхме неразделни – училище, армия, риба. През ’94 ловихме заедно на първия голям маратон тук.“',
        'Vito stares at his float for a long time. “His name is Borislav. Bobby. We were inseparable – school, army, fishing. In ’94 we fished the first big marathon here together.”'),
      P('„Бяхме първи. После, в нощта преди последния кантар, в торбите ни се оказаха риби, натъпкани с олово. Дисквалифицираха ни пред целия град. Аз мислех, че е той. Той мислеше, че съм аз.“ Вито се изплюва в тревата. „Тридесет години не сме си проговорили.“',
        '“We were in first place. Then, the night before the final weigh-in, our sacks turned out to hold fish stuffed with lead. They disqualified us in front of the whole town. I thought it was him. He thought it was me.” Vito spits into the grass. “Thirty years we haven’t spoken.”')
    ],
    onEnter: [{ card: 'vitoStory' }],
    choices: [
      { to: '14', label: L('Замълчи и подай на Вито бутилката с вода', 'Say nothing and pass Vito the water bottle') }
    ]
  },
  14: {
    chapter: 2,
    title: L('Следобедният гигант', 'The Afternoon Giant'),
    art: { time: 'day', parts: ['reeds', 'alarmRods', 'fishJump'] },
    text: [
      P('Вито нагласява втора въдица – по-здрава, с тежко олово и три зърна царевица на „косъм“. „Шаранът идва следобед, когато водата се затопли.“',
        'Vito sets up a second rod – a sturdier one, with a heavy lead and three grains of corn on a “hair”. “Carp come in the afternoon, once the water warms up.”'),
      P('Час по-късно макарата изведнъж запищява – тънко, яростно, нон-стоп! Влакното се изнизва като от ракета. „ВДИГАЙ!“ – крещи Вито.',
        'An hour later the reel suddenly screams – thin, furious, non-stop! Line pours off as if tied to a rocket. “LIFT!” Vito yells.'),
      P('Въдицата се огъва в дъга до дръжката. Това не е костур. Това е нещо огромно.',
        'The rod bends into an arc right down to the handle. This is no perch. This is something huge.')
    ],
    tip: 'bite',
    tackle: ['rod_carp', 'reel_baitrunner', 'hook_carp', 'bait_corn'],
    steps: [
      { type: 'fight', fish: 'carp', win: '15', lose: '16' }
    ]
  },
  15: {
    chapter: 2,
    title: L('Тръпката', 'The Thrill'),
    art: { time: 'dusk', parts: ['reeds', 'hero', 'bigFish', 'vito'] },
    text: [
      P('Когато шаранът най-сетне се плъзга в кепа, краката ти треперят. Бронзови люспи, големи като монети, мустачки, опашка като гребло. Сърцето ти бие в ушите.',
        'When the carp finally slides into the net, your legs are shaking. Bronze scales as big as coins, whiskers, a tail like a paddle. Your heart pounds in your ears.'),
      P('Вито го слага на мокрия дюшек и коленичи до теб. „Ето това, момче. Това е причината старци като мен да стават в четири сутринта.“',
        'Vito lays it on the wet mat and kneels beside you. “That’s it, kid. That’s why old men like me get up at four in the morning.”'),
      P('Пускате го заедно. Шаранът замира за миг в ръцете ти, после с един замах на опашката изчезва в дълбокото. Знаеш, че вече никога няма да си същият.',
        'You release it together. The carp rests for a moment in your hands, then with one flick of its tail vanishes into the deep. You know you’ll never be the same again.')
    ],
    onEnter: [{ skill: 1 }, { flag: 'bigCarp' }],
    tip: 'release',
    tackle: ['acc_net', 'acc_mat'],
    choices: [
      { to: '45', label: L('Към дома – с най-широката усмивка', 'Head home – with the widest grin') }
    ]
  },
  16: {
    chapter: 2,
    title: L('Скъсаното влакно', 'The Snapped Line'),
    art: { time: 'dusk', parts: ['reeds', 'hero', 'vito', 'brokenLine'] },
    text: [
      P('Пук! Влакното се скъсва точно до възела и въдицата се изправя, празна и лека. Гърлото ти се стяга.',
        'Snap! The line breaks right at the knot and the rod springs straight, empty and light. Your throat tightens.'),
      P('Вито взима края на влакното и го оглежда. „Възелът. Възелът винаги е най-слабото място.“ Изважда ново влакно и бавно ти показва Паломар – двойна примка, прост възел, през кукичката, навлажни, стегни. „Сега ти. Десет пъти.“',
        'Vito picks up the end of the line and inspects it. “The knot. The knot is always the weakest point.” He takes out fresh line and slowly shows you a Palomar – double loop, overhand knot, over the hook, wet it, pull tight. “Now you. Ten times.”')
    ],
    onEnter: [{ card: 'palomar' }],
    tip: 'knots',
    choices: [
      { to: '45', label: L('Връзвай, докато пръстите те заболят', 'Tie knots until your fingers ache') }
    ]
  },

  // ======================= CHAPTER 3 – THE SECRET =======================
  17: {
    chapter: 3,
    title: L('Плакатът', 'The Poster'),
    art: { time: 'day', parts: ['shopFront', 'poster', 'hero'] },
    text: [
      P('Седмица по-късно на витрината на рибарския магазин „При Кирчо“ се появява плакат: „ГОЛЯМ 100-ЧАСОВ МАРАТОН ТИХА ВОДА. За първи път от 1994 г. Отбори от двама. Награда – Сребърният шаран!“',
        'A week later a poster appears in the window of Kircho’s tackle shop: “GREAT 100-HOUR QUIET WATER MARATHON. For the first time since 1994. Teams of two. Prize – the Silver Carp!”'),
      P('Сто часа. Четири денонощия и четири часа край водата. Под 18 години се участва само с възрастен съотборник. Тичаш при Вито.',
        'A hundred hours. Four days and four hours by the water. Under-18s may only enter with an adult teammate. You run to Vito.'),
      P('Той дори не вдига глава от лодката. „Не. Няма да стъпя на онова състезание никога повече.“',
        'He doesn’t even look up from the boat. “No. I’ll never set foot in that competition again.”')
    ],
    tip: 'competition',
    choices: [
      { to: '18', label: L('Покажи му значката от ’94', 'Show him the ’94 badge'), if: { card: 'badge94' } },
      { to: '18', label: L('„Не беше ти, нали? И не беше Боби.“', '“It wasn’t you, was it? And it wasn’t Bobby.”'), if: { card: 'vitoStory' } },
      { label: L('Опитай да го убедиш (Късмет)', 'Try to persuade him (Luck)'), test: { stat: 'luck', success: '18', fail: '19' } },
      { to: '19', label: L('Добре. Ще тренирам сам.', 'Fine. I’ll train on my own.') }
    ]
  },
  18: {
    chapter: 3,
    title: L('„Ще те тренирам“', '“I’ll Train You”'),
    art: { time: 'dusk', parts: ['yard', 'vito', 'hero', 'campfire'] },
    text: [
      P('Вито дълго мълчи. После оставя шкурката. „Ще те тренирам. За състезанието… ще видим.“',
        'Vito is silent for a long time. Then he puts down the sandpaper. “I’ll train you. As for the competition… we’ll see.”'),
      P('Леля Роза излиза с тава баница и ви гледа над очилата: „Най-после. Тридесет години чакам този човек да се усмихне на тази дума.“',
        'Aunt Rosa comes out with a tray of banitsa and eyes you both over her glasses: “Finally. Thirty years I’ve waited for this man to smile at that word.”'),
      P('Остават четири седмици. Върху какво ще наблегнете?',
        'Four weeks to go. What will you focus on?')
    ],
    onEnter: [{ flag: 'vitoTrains' }, { energy: 2 }],
    choices: TRAINING_CHOICES
  },
  19: {
    chapter: 3,
    title: L('Сам срещу водата', 'Alone Against the Water'),
    art: { time: 'day', parts: ['yard', 'hero', 'bucket'] },
    text: [
      P('Добре тогава. Ако трябва – сам. Гледаш видеоклипове, четеш форуми, стоиш в двора и хвърляш към кофа, докато съседите започват да ти ръкопляскат.',
        'Fine then. Alone if you must. You watch videos, read forums and stand in the yard casting at a bucket until the neighbours start applauding.'),
      P('Понякога зад перденцето на Вито помръдва сянка. Гледа те. Тайно.',
        'Sometimes a shadow moves behind Vito’s curtain. He’s watching. Secretly.'),
      P('Остават четири седмици. Върху какво ще наблегнеш?',
        'Four weeks to go. What will you focus on?')
    ],
    choices: TRAINING_CHOICES
  },
  20: {
    chapter: 3,
    title: L('Светлините в полунощ', 'Lights at Midnight'),
    art: { time: 'night', parts: ['stars', 'moon', 'willow', 'lights', 'hero'] },
    text: [
      P('Нощна сесия край Тиха вода. Звездите се оглеждат във водата, а щурците свирят. Около полунощ виждаш нещо странно: два бледи лъча от фенерчета се движат над водата до старата върба. Без мотор. Само тихо плискане на гребла.',
        'A night session at Quiet Water. Stars are reflected in the water and crickets sing. Around midnight you see something strange: two pale torch beams moving over the water near the old willow. No engine. Just the soft dip of oars.'),
      P('Вито спи в шезлонга си и хърка.', 'Vito is asleep in his chair, snoring.', { flag: 'vitoTrains' }),
      P('Тук си с баща си, който спи в колата.', 'You’re here with your dad, who’s asleep in the car.', { notFlag: 'vitoTrains' }),
      P('Какво правиш?', 'What do you do?')
    ],
    tip: 'night',
    choices: [
      { to: '21', label: L('Вземи малката лодка и тихо се приближи', 'Take the little boat and quietly row closer') },
      { to: '22', label: L('Изгаси челника и наблюдавай от брега', 'Switch off your head torch and watch from the bank') }
    ]
  },
  21: {
    chapter: 3,
    title: L('Мрежата', 'The Net'),
    art: { time: 'night', parts: ['stars', 'moon', 'boatWater', 'net'] },
    text: [
      P('Гребеш бавно. Светлините изчезват зад носа. На мястото, където са били, кърмата ти се закача за нещо – бракониерска мрежа, опъната между два кола! В нея се мятат десетки шарани.',
        'You row slowly. The lights disappear behind the point. Where they were, your stern catches on something – a poacher’s net stretched between two poles! Dozens of carp are thrashing inside.'),
      P('Сърцето ти препуска. Някой лови риба незаконно – точно преди маратона.',
        'Your heart races. Someone is netting fish illegally – right before the marathon.')
    ],
    onEnter: [{ flag: 'sawNet' }],
    tip: 'ethics',
    choices: [
      { to: '23', label: L('Освободи рибите веднага', 'Free the fish right now') },
      { to: '24', label: L('Снимай всичко и се обади на рибната инспекция', 'Photograph everything and call the fisheries inspector') }
    ]
  },
  22: {
    chapter: 3,
    title: L('Червените шапки', 'The Red Caps'),
    art: { time: 'night', parts: ['stars', 'willow', 'boatWater', 'lights'] },
    text: [
      P('В тъмното очите ти свикват. В лодката има двама мъже с червени шапки. На лунната светлина различаваш логото: „ГОЛИАТ“ – отборът, който печели всички състезания в областта.',
        'In the dark your eyes adjust. Two men in red caps sit in the boat. In the moonlight you make out the logo: “GOLIATH” – the team that wins every competition in the region.'),
      P('Изтеглят мрежа, пълна с шарани, и ги прехвърлят в огромна торба, вързана в тръстиката до сектор 1. Тяхното място на маратона! Ще „хванат“ същите риби втори път пред съдиите…',
        'They haul in a net full of carp and transfer them to a huge sack tied in the reeds by peg 1. Their marathon spot! They’ll “catch” the same fish again in front of the judges…'),
      P('Единият изпуска шапката си във водата и тя доплува до брега – право в краката ти.',
        'One of them drops his cap in the water and it drifts to the bank – right at your feet.')
    ],
    onEnter: [{ card: 'goliathCap' }, { flag: 'sawGoliath' }],
    choices: [
      { to: '24', label: L('Обади се на рибната инспекция', 'Call the fisheries inspector') },
      { to: '25', label: L('Изчакай да си тръгнат и се оттегли тихо', 'Wait for them to leave and slip away') }
    ]
  },
  23: {
    chapter: 3,
    title: L('Свобода', 'Freedom'),
    art: { time: 'night', parts: ['stars', 'moon', 'boatWater', 'net', 'fishJump'] },
    text: [
      P('С ножчето от рибарската кутия срязваш мрежата. Шаран след шаран се изплъзва в тъмното, а водата кипи от опашки. Чувството е невероятно.',
        'With the knife from your tackle box you slash the net. Carp after carp slips into the dark, the water boiling with tails. The feeling is incredible.'),
      P('Тогава отнякъде се чува мотор. Към теб идва лодка с изгасени светлини!',
        'Then you hear an engine. A boat with its lights off is heading straight for you!')
    ],
    onEnter: [{ luck: 1 }],
    steps: [
      { type: 'test', stat: 'luck', success: '25', fail: '26', label: L('Успееш ли да се скриеш в тръстиката?', 'Can you hide in the reeds in time?') }
    ]
  },
  24: {
    chapter: 3,
    title: L('Инспектор Стоянова', 'Inspector Stoyanova'),
    art: { time: 'dawn', parts: ['mist', 'reeds', 'inspector', 'hero'] },
    text: [
      P('На разсъмване пристига рибният инспектор – жилава жена с гумени ботуши и поглед като на ястреб. Мария Стоянова. Конфискува мрежата и снима всичко.',
        'At dawn the fisheries inspector arrives – a wiry woman in rubber boots with a hawk’s stare. Maria Stoyanova. She confiscates the net and photographs everything.'),
      P('„Знам кои са, но нямам доказателства“, мърмори тя. После ти подава визитка. „Ако видиш нещо подозрително на маратона – звънни ми. Денем или нощем.“',
        '“I know who they are, but I have no proof,” she mutters. Then she hands you a card. “If you see anything suspicious at the marathon – call me. Day or night.”')
    ],
    onEnter: [{ card: 'inspector' }, { flag: 'reported' }],
    tip: 'ethics',
    choices: [
      { to: '25', label: L('Обиколи брега, преди да си тръгнеш', 'Walk the bank before you leave') }
    ]
  },
  25: {
    chapter: 3,
    title: L('Бутилката в тръстиката', 'The Bottle in the Reeds'),
    art: { time: 'dawn', parts: ['mist', 'willow', 'bottle'] },
    text: [
      P('Под старата върба, чиито клони пият вода, нещо се удря в камъните. Зелена бутилка, запушена с восък. Вътре – навита на руло карта на язовира.',
        'Under the old willow, whose branches drink from the water, something knocks against the stones. A green bottle sealed with wax. Inside – a rolled-up map of the reservoir.'),
      P('С мастило е отбелязано едно място – вирът точно под върбата, сектор 7. До него с познатия изящен почерк: „Където старата върба пие вода, Царят спи. – Б.“',
        'One spot is marked in ink – the pool right under the willow, peg 7. Next to it, in that familiar elegant handwriting: “Where the old willow drinks the water, the King sleeps. – B.”'),
      P('Кой е „Б.“? И кой е Царят?', 'Who is “B.”? And who is the King?')
    ],
    onEnter: [{ card: 'bottleMap' }],
    tip: 'reading',
    choices: [
      { to: '48', label: L('Провери старата хижа на пазача над стената', 'Check the old keeper’s hut above the dam wall') },
      { to: '27', label: L('Към магазина на Кирчо – време е за подготовка', 'To Kircho’s shop – time to get ready') }
    ]
  },
  26: {
    chapter: 3,
    title: L('„Не си пъхай носа“', '“Keep Your Nose Out”'),
    art: { time: 'night', parts: ['stars', 'boatWater', 'goliath'] },
    text: [
      P('Прожектор те заслепява. Двама мъже с червени шапки. По-едрият – огромен, с брада и златна верижка – се надвесва над лодката ти.',
        'A spotlight blinds you. Two men in red caps. The bigger one – enormous, bearded, with a gold chain – leans over your boat.'),
      P('„Хлапе, знаеш ли кой съм аз? Гошо Голиата. Прибирай се. И не си пъхай носа в маратона.“ Бутва лодката ти с греблото и двамата изчезват в мрака. Треперейки, гребеш към брега.',
        '“Kid, do you know who I am? Gosho Goliath. Go home. And keep your nose out of the marathon.” He shoves your boat away with an oar and the two of them vanish into the dark. Shaking, you row to the bank.')
    ],
    onEnter: [{ energy: -2 }, { luck: -1 }, { flag: 'goliathKnows' }],
    choices: [
      { to: '25', label: L('Скрий се под върбата, докато съмне', 'Hide under the willow until dawn') }
    ]
  },

  // ======================= CHAPTER 4 – OLD FRIENDS =======================
  27: {
    chapter: 4,
    title: L('Магазинът на Кирчо', 'Kircho’s Shop'),
    art: { time: 'indoor', parts: ['shop'] },
    text: [
      P('Магазинът мирише на гума, пелети и кафе. Кирчо – дребен, плешив, с очила на върха на носа – знае всяка кукичка по име. „За маратона ли? Тогава слушай – дюшекът е задължителен по правилата. Останалото е по избор.“',
        'The shop smells of rubber, pellets and coffee. Kircho – small, bald, glasses on the tip of his nose – knows every hook by name. “For the marathon? Then listen – an unhooking mat is mandatory under the rules. The rest is up to you.”'),
      P('Имаш парите от рождения ден. Избирай разумно – не можеш да купиш всичко.',
        'You have your birthday money. Choose wisely – you can’t buy everything.')
    ],
    tackle: ['acc_mat', 'acc_net', 'acc_alarm', 'acc_bivvy', 'acc_headlamp', 'bait_boilie'],
    steps: [
      { type: 'shop' }
    ],
    choices: [
      { to: '28', label: L('Към касата', 'To the till') }
    ]
  },
  28: {
    chapter: 4,
    title: L('Зеленото палто', 'The Green Coat'),
    art: { time: 'indoor', parts: ['shop', 'bobbyLeft'] },
    text: [
      P('Звънчето над вратата звънва. Влиза мъжът със зеленото палто. Отблизо е стар, слаб, с бяла брада и най-сините очи, които си виждал.',
        'The bell above the door rings. In walks the man in the green coat. Up close he’s old and thin, with a white beard and the bluest eyes you’ve ever seen.'),
      P('„Ти си момчето с въдицата“, казва той. „Аз съм Борислав Каменов. Боби. Аз сложих плика.“ Кирчо изпуска кутия с кукички.',
        '“You’re the boy with the rod,” he says. “I’m Borislav Kamenov. Bobby. I put the envelope in.” Kircho drops a box of hooks.'),
      P('„Кирчо ми каза, че родителите ти купуват въдица за момчето от съседната на Вито къща. Мислех, че ако Вито види кукичката… може би ще си спомни.“ Гласът му трепва. „След маратона заминавам при дъщеря си в Канада. Завинаги. Искам да си оправя сметките с Тиха вода. И с Вито.“',
        '“Kircho told me your parents were buying a rod for the kid next door to Vito. I thought if Vito saw the hook… maybe he’d remember.” His voice wavers. “After the marathon I’m moving to my daughter’s in Canada. For good. I want to settle my accounts with Quiet Water. And with Vito.”'),
      P('Зад тезгяха Кирчо е пребледнял като платно.', 'Behind the counter, Kircho has gone white as a sheet.')
    ],
    choices: [
      { to: '29', label: L('Уреди тайна среща под старата върба', 'Arrange a secret meeting under the old willow') },
      { to: '30', label: L('Разкажи всичко на Вито още сега', 'Tell Vito everything right now') }
    ]
  },
  29: {
    chapter: 4,
    title: L('Под върбата', 'Under the Willow'),
    art: { time: 'dusk', parts: ['willow', 'vito', 'bobby', 'hero'] },
    text: [
      P('Казваш на Вито само: „Ела на върбата в седем. Важно е.“ Когато вижда Боби, той спира като закован. Двамата старци стоят един срещу друг и мълчат цяла вечност.',
        'You tell Vito only: “Come to the willow at seven. It’s important.” When he sees Bobby he stops dead. The two old men face each other in silence for an eternity.'),
      P('Тогава от храстите излиза Кирчо, мачкайки каскета си. „Трябва да ви кажа нещо. През ’94 бях помощник на кантара. В нощта преди претеглянето видях Гошо Голиата до вашите торби с рибата. Бях на седемнадесет и ме беше страх от него. Мълчах тридесет години.“',
        'Then Kircho steps out of the bushes, wringing his cap. “I have to tell you something. In ’94 I was the weigh-in assistant. The night before the weigh-in I saw Gosho Goliath by your fish sacks. I was seventeen and scared of him. I’ve kept quiet for thirty years.”'),
      P('Вито протяга ръка. Боби я стиска. Никой не казва нищо. Не е нужно. После Боби бърка в джоба си и ти подава смачкано листче: „Рецептата ми. Само за специални случаи.“',
        'Vito holds out his hand. Bobby takes it. No one says anything. No one needs to. Then Bobby reaches into his pocket and hands you a crumpled note: “My recipe. Only for special occasions.”')
    ],
    onEnter: [{ card: 'friendship' }, { card: 'bobbyRecipe' }, { flag: 'reunited' }],
    choices: [
      { to: '49', label: L('„Значи… ще ловим заедно?“', '“So… we’re fishing together?”') }
    ]
  },
  30: {
    chapter: 4,
    title: L('Буря в двора', 'Storm in the Yard'),
    art: { time: 'night', parts: ['yard', 'vito', 'hero', 'stars'] },
    text: [
      P('Разказваш на Вито всичко. Той почервенява, хвърля каскета на земята и се затваря в къщата. Леля Роза ти маха: „Остави го. Сам ще дойде.“',
        'You tell Vito everything. He goes red, throws his cap on the ground and shuts himself in the house. Aunt Rosa waves at you: “Leave him. He’ll come round.”'),
      P('В полунощ чукат на прозореца ти. Вито, с яке и фенер. „Заведи ме при него.“',
        'At midnight there’s a knock at your window. Vito, in a jacket, holding a lantern. “Take me to him.”'),
      P('В малката кухня на Боби, на чай от липа, Кирчо идва и признава всичко – как през ’94 видял Гошо Голиата до торбите им и мълчал от страх. Двамата старци плачат и се смеят едновременно.',
        'In Bobby’s small kitchen, over linden tea, Kircho arrives and confesses everything – how in ’94 he saw Gosho Goliath by their sacks and kept silent out of fear. The two old men cry and laugh at the same time.')
    ],
    onEnter: [{ card: 'truth' }, { card: 'friendship' }, { flag: 'reunited' }],
    choices: [
      { to: '49', label: L('„Тогава да им покажем на Голиат“', '“Then let’s show Goliath”') }
    ]
  },

  // ======================= CHAPTER 5 – 100 HOURS =======================
  31: {
    chapter: 5,
    title: L('Регистрация', 'Registration'),
    art: { time: 'day', parts: ['flags', 'tent', 'vito', 'hero', 'bobby'] },
    text: [
      P('Брегът на Тиха вода е неузнаваем: знаменца, палатки, микрофон, мирис на кафе и кебапчета. Двадесет отбора. Отбор „Голиат“ пристига с бус, облепен с логото си. Гошо те поглежда и се ухилва.',
        'The banks of Quiet Water are unrecognisable: bunting, tents, a microphone, the smell of coffee and grilled kebapche. Twenty teams. Team “Goliath” arrives in a van plastered with its logo. Gosho spots you and grins.'),
      P('Правилата: 100 часа. Броят се само шарани – обикновен, огледален и бял амур. Всяка риба се претегля пред съдия и се пуска. Дюшек – задължителен. Твоят съотборник е Вито. Боби ще е на брега като „секундант“.',
        'The rules: 100 hours. Only carp count – common, mirror and grass carp. Every fish is weighed in front of a judge and released. Unhooking mat – mandatory. Your teammate is Vito. Bobby will be on the bank as your “second”.'),
      P('Съдията проверява такъмите ви.', 'The judge checks your gear.')
    ],
    onEnter: [{ compStart: true }, { restore: 'energy' }],
    tip: 'competition',
    tackle: ['acc_mat', 'acc_scale', 'hook_barbless'],
    choices: [
      { to: '32', label: L('Покажи дюшека си', 'Show your mat'), if: { itemBonus: 'mat' } },
      { to: '32', label: L('Нямаш дюшек… Вито вади стария си', 'No mat… Vito digs out his old one'), if: { notItemBonus: 'mat' }, effects: [{ item: 'vitoMat' }, { luck: -1 }] }
    ]
  },
  32: {
    chapter: 5,
    title: L('Жребият', 'The Draw'),
    art: { time: 'day', parts: ['flags', 'pegCards'] },
    text: [
      P('Съдията разбърква картите със секторите. Всеки отбор тегли по една. От нея зависи всичко.',
        'The judge shuffles the peg cards. Each team draws one. Everything depends on it.'),
      P('Боби ти намига и кимва към картата в джоба ти. На нея е отбелязан сектор 7 – Старата върба. Ако Царят спи някъде, то е там…',
        'Bobby winks and nods at the map in your pocket. It marks peg 7 – the Old Willow. If the King sleeps anywhere…', { card: 'bottleMap' })
    ],
    steps: [
      { type: 'peg' }
    ],
    choices: [
      { to: '33', label: L('Към сектора!', 'To the peg!') }
    ]
  },
  33: {
    chapter: 5,
    title: L('Час 0: Стратегия', 'Hour 0: Strategy'),
    art: { time: 'day', parts: ['tent', 'alarmRods', 'vito', 'hero'] },
    text: [
      P('Палатката е опъната, въдиците – на стойката. Сирената изревава: МАРАТОНЪТ ЗАПОЧНА! Вито се обръща към теб: „Ти решаваш, капитане. Как ще захранваме?“',
        'The tent is up, the rods are on the pod. The siren wails: THE MARATHON HAS BEGUN! Vito turns to you: “Your call, captain. How do we feed?”')
    ],
    tip: 'feeding',
    tackle: ['acc_spod', 'bait_pellet', 'acc_rodpod'],
    choices: [
      { to: '34', label: L('Тежко захранване с ракетата – да ги привлечем всички', 'Heavy spodding – draw them all in'), effects: [{ nextWeight: 0.2 }, { energy: -1 }] },
      { to: '34', label: L('Точково – малко храна, точно на мястото', 'Pinpoint – a little food, right on the spot'), effects: [{ nextFight: 1 }] },
      { to: '34', label: L('Без захранка – чакаме и наблюдаваме', 'No feeding – wait and watch'), effects: [{ luck: 1 }] }
    ]
  },
  34: {
    chapter: 5,
    title: L('Час 12: Първият звън', 'Hour 12: First Run'),
    art: { time: 'dusk', parts: ['tent', 'alarmRods', 'hero'] },
    text: [
      P('Първите часове минават в тишина. После, на залез, алармата избухва в писък!',
        'The first hours pass in silence. Then, at sunset, the alarm explodes into a scream!')
    ],
    onEnter: [{ hours: 12 }],
    tip: 'landing',
    steps: [
      { type: 'event' },
      { type: 'fight', fish: 'peg' }
    ],
    choices: [
      { to: '35', label: L('Към първата нощ', 'Into the first night') }
    ]
  },
  35: {
    chapter: 5,
    title: L('Час 30: Саботаж', 'Hour 30: Sabotage'),
    art: { time: 'night', parts: ['stars', 'tent', 'goliath'] },
    text: [
      P('Посред нощ – плясъци пред сектора ви. Някой хвърля огромни топки захранка право в мястото ви, за да „затрупа“ рибата с храна. Под лунната светлина проблясва червена шапка.',
        'In the dead of night – splashes in front of your peg. Someone is lobbing huge balls of groundbait into your swim to stuff the fish full. A red cap glints in the moonlight.'),
      P('Вито стиска юмруци. „Пак те. Като през ’94.“', 'Vito clenches his fists. “Them again. Just like in ’94.”')
    ],
    onEnter: [{ hours: 30 }, { energy: -1 }],
    choices: [
      { to: '52', label: L('Обади се на инспектор Стоянова', 'Call Inspector Stoyanova'), if: { card: 'inspector' }, effects: [{ flag: 'inspectorWatching' }] },
      { to: '52', label: L('Покажи червената шапка на съдиите', 'Show the red cap to the judges'), if: { card: 'goliathCap' }, effects: [{ flag: 'judgesWarned' }] },
      { label: L('Иди и им се противопостави (Късмет)', 'Go and confront them (Luck)'), test: { stat: 'luck', success: '52', fail: '52', failEffects: [{ energy: -2 }], successEffects: [{ nextFight: 1 }] } },
      { to: '52', label: L('Игнорирай ги и смени мястото на въдиците', 'Ignore them and move your rods'), effects: [{ nextFight: -1 }] }
    ]
  },
  36: {
    chapter: 5,
    title: L('Час 50: Нов ден', 'Hour 50: A New Day'),
    art: { time: 'dawn', parts: ['mist', 'tent', 'alarmRods'] },
    text: [
      P('Зората е розова. Половината маратон мина. Очите ти парят, но Вито прави кафе на газовия котлон и ти подава чаша какао. „Маратонът не се печели в първия час, а в последния.“',
        'Dawn is pink. Half the marathon is gone. Your eyes sting, but Vito brews coffee on the gas stove and hands you a mug of cocoa. “A marathon isn’t won in the first hour but in the last.”')
    ],
    onEnter: [{ hours: 50 }, { energy: -1 }],
    steps: [
      { type: 'event' },
      { type: 'fight', fish: 'peg' }
    ],
    choices: [
      { to: '37', label: L('Небето на запад потъмнява…', 'The western sky is darkening…') }
    ]
  },
  37: {
    chapter: 5,
    title: L('Час 64: Бурята', 'Hour 64: The Storm'),
    art: { time: 'storm', parts: ['rain', 'lightning', 'tent'] },
    text: [
      P('Бурята идва като стена. Гръмотевиците тресат водата. Съдиите обявяват пауза: всички въдици навън, никой под дърветата!',
        'The storm arrives like a wall. Thunder shakes the water. The judges call a pause: all rods out, nobody under the trees!'),
      P('Вятърът грабва палатката ви и я дърпа към водата.', 'The wind grabs your tent and drags it towards the water.')
    ],
    onEnter: [{ hours: 64 }],
    tip: 'safety',
    choices: [
      { to: '38', label: L('Бивакът ти е закрепен като скала', 'Your bivvy is pegged down like a rock'), if: { item: 'bivvy' } },
      { label: L('Хвърли се да укрепиш палатката (Сръчност)', 'Dive in to secure the tent (Skill)'), test: { stat: 'skill', success: '38', fail: '38', failEffects: [{ energy: -3 }], successEffects: [{ energy: -1 }] } }
    ]
  },
  38: {
    chapter: 5,
    title: L('Час 76: Дъхът на Царя', 'Hour 76: The King’s Breath'),
    art: { time: 'dusk', parts: ['willow', 'king', 'hero'] },
    text: [
      P('След бурята водата е топла и мътна. Изведнъж, точно до клоните на старата върба, водата се надига в огромна вълна, сякаш под нея се обръща подводница. После – тишина и мехурчета, големи като юмрук.',
        'After the storm the water is warm and cloudy. Suddenly, right by the old willow’s branches, the water bulges into a huge swell as if a submarine were turning beneath it. Then – silence, and bubbles as big as fists.'),
      P('Боби хваща ръката ти. Пръстите му треперят. „Това е той. Царят. Видях го за последно през ’94.“',
        'Bobby grabs your arm. His fingers are trembling. “That’s him. The King. I last saw him in ’94.”'),
      P('Вирът е в сектора ви. Точно там, където сочи картата.', 'The pool is in your peg. Exactly where the map points.', { flag: 'peg_willow' })
    ],
    onEnter: [{ hours: 76 }, { energy: -1 }],
    steps: [
      { type: 'event' }
    ],
    choices: [
      { to: '39', label: L('Сложи бойли по рецептата на Боби и метни към вира на върбата', 'Bait up with Bobby’s recipe and cast to the willow pool'), if: { all: [{ card: 'bobbyRecipe' }, { any: [{ flag: 'peg_willow' }, { card: 'bottleMap' }] }] } },
      { to: '39', label: L('Метни право в мехурчетата до върбата', 'Cast right into the bubbles by the willow'), if: { any: [{ flag: 'peg_willow' }, { card: 'bottleMap' }] } },
      { to: '40', label: L('Остани на сигурните места', 'Stick to the safe spots') }
    ]
  },
  39: {
    chapter: 5,
    title: L('Царят', 'The King'),
    art: { time: 'night', parts: ['moon', 'stars', 'willow', 'heroRod', 'king'] },
    text: [
      P('Чакаш. Час. Два. Луната се издига над върбата. И тогава алармата не запищява – тя ВИЕ. Макарата се върти толкова бързо, че фрикционът пуши.',
        'You wait. An hour. Two. The moon rises over the willow. And then the alarm doesn’t scream – it HOWLS. The reel spins so fast the drag is smoking.'),
      P('Вдигаш въдицата и усещаш нещо като жива стена. Не можеш да го спреш. Можеш само да издържиш. Вито и Боби застават от двете ти страни. Целият бряг се събужда.',
        'You lift the rod and feel something like a living wall. You can’t stop it. You can only hold on. Vito and Bobby stand on either side of you. The whole bank wakes up.')
    ],
    onEnter: [{ hours: 84 }],
    steps: [
      { type: 'fight', fish: 'king', win: '41', lose: '42' }
    ]
  },
  40: {
    chapter: 5,
    title: L('Час 84: Сигурната вода', 'Hour 84: Safe Water'),
    art: { time: 'night', parts: ['stars', 'moon', 'tent', 'alarmRods'] },
    text: [
      P('Решаваш да не рискуваш. Вирът до върбата е пълен с корени и клони – място, където се губят и риби, и влакна. Метваш към открита вода и чакаш.',
        'You decide not to risk it. The willow pool is full of roots and branches – a place where fish and lines get lost. You cast to open water and wait.'),
      P('Боби въздиша тихо, но кимва. „Умно. Царят избира сам кога.“', 'Bobby sighs quietly but nods. “Wise. The King chooses his own time.”')
    ],
    onEnter: [{ hours: 84 }],
    steps: [
      { type: 'fight', fish: 'peg' }
    ],
    choices: [
      { to: '43', label: L('Последните часове!', 'The final hours!') }
    ]
  },
  41: {
    chapter: 5,
    title: L('Корона от люспи', 'A Crown of Scales'),
    art: { time: 'night', parts: ['moon', 'stars', 'hero', 'vito', 'bobby', 'kingMat'] },
    text: [
      P('Когато Царят най-сетне ляга в кепа, брегът избухва в аплодисменти. На мокрия дюшек лежи огледален шаран, огромен като прасе, с люспи като стари златни монети. На гърба му – белег във форма на корона.',
        'When the King finally slides into the net, the bank erupts in applause. On the wet mat lies a mirror carp as big as a pig, with scales like old gold coins. On his back – a crown-shaped scar.'),
      P('Вито и Боби плачат открито. „Тридесет години“, шепне Боби. „Тридесет години, а ти го хвана за една нощ.“',
        'Vito and Bobby are openly weeping. “Thirty years,” Bobby whispers. “Thirty years, and you caught him in one night.”'),
      P('Докато вадиш кукичката, пръстите ти напипват нещо друго в ъгъла на устата му – стара, позеленяла месингова кукичка, обрасла в люспеста кожа. Вито я поема с треперещи ръце и я обръща към челника. На стъблото е гравирано „В.П.“',
        'As you remove your hook, your fingers find something else in the corner of his mouth – an old, green-tarnished brass hook, half grown into the skin. Vito takes it with shaking hands and turns it to the head-torch light. Engraved on the shank: “V.P.”'),
      P('„Моята“, прошепва той. „През ’94 го закачих. Влакното се скъса в нощта на кантара и аз… аз мислех, че Боби го е прерязал.“ Боби поклаща глава: „А аз мислех, че ти си си тръгнал, за да не делим славата.“ Двамата старци се гледат – и се разсмиват през сълзи. Тридесет години заради едно скъсано влакно.',
        '“Mine,” he whispers. “I hooked him in ’94. The line broke the night of the weigh-in and I… I thought Bobby had cut it.” Bobby shakes his head: “And I thought you’d walked off so we wouldn’t share the glory.” The two old men look at each other – and burst out laughing through their tears. Thirty years because of one broken line.'),
      P('Съдията тича с кантара. Но Царят диша тежко. Всяка минута на сушата е изпитание за него. Какво решаваш?',
        'The judge runs over with the scales. But the King is breathing heavily. Every minute on land is hard on him. What do you decide?')
    ],
    onEnter: [{ flag: 'kingCaught' }, { card: 'vitoHook' }],
    tip: 'release',
    choices: [
      { to: '43', label: L('Бързо претегляне пред съдията и веднага във водата', 'A quick weigh-in for the judge, then straight back'), effects: [{ flag: 'kingWeighed' }] },
      { to: '43', label: L('Без кантар – пусни го веднага. Някои неща не се теглят.', 'No scales – release him now. Some things aren’t for weighing.'), effects: [{ uncount: 'king' }, { card: 'kingScale' }, { flag: 'kingFree' }, { luck: 2 }] }
    ]
  },
  42: {
    chapter: 5,
    title: L('Песента на влакното', 'The Song of the Line'),
    art: { time: 'night', parts: ['moon', 'willow', 'hero', 'brokenLine'] },
    text: [
      P('Царят прави последен напън към корените на върбата. Влакното пее като струна на китара… и замлъква.',
        'The King makes one last run for the willow roots. The line sings like a guitar string… and falls silent.'),
      P('Стоиш с отпусната въдица. Вито слага ръка на рамото ти. „Царят избира кога“, казва той. „Днес ти показа, че си достоен. Това е повече, отколкото постигнахме ние за тридесет години.“',
        'You stand there with a slack rod. Vito puts his hand on your shoulder. “The King chooses when,” he says. “Today he showed you you’re worthy. That’s more than we managed in thirty years.”')
    ],
    onEnter: [{ luck: 1 }, { flag: 'kingLost' }],
    choices: [
      { to: '43', label: L('Избърши сълзите. Маратонът не е свършил.', 'Wipe your eyes. The marathon isn’t over.') }
    ]
  },
  43: {
    chapter: 5,
    title: L('Час 94: Последният кантар', 'Hour 94: The Final Weigh-in'),
    art: { time: 'dawn', parts: ['flags', 'scaleStand', 'goliath'] },
    text: [
      P('Последни часове. Отбор „Голиат“ внезапно започва да вади шаран след шаран – всички от сектор 1, всички с подозрително еднакви наранявания по устата. Гошо се хвали пред микрофона.',
        'The final hours. Team “Goliath” suddenly starts landing carp after carp – all from peg 1, all with suspiciously identical mouth marks. Gosho is bragging into the microphone.'),
      P('Инспектор Стоянова вече е тук – повикана от теб. Тя гледа торбата в тръстиката.', 'Inspector Stoyanova is already here – you called her. She’s eyeing the sack in the reeds.', { flag: 'inspectorWatching' }),
      P('Имаш ли какво да кажеш? Но първо – последен шанс за риба!', 'Do you have anything to say? But first – one last chance for a fish!')
    ],
    onEnter: [{ hours: 94 }],
    steps: [
      { type: 'fight', fish: 'peg' }
    ],
    choices: [
      { to: '44', label: L('Посочи торбата в тръстиката на инспектор Стоянова', 'Point Inspector Stoyanova to the sack in the reeds'), if: { card: 'inspector' }, effects: [{ flag: 'goliathDQ' }] },
      { to: '44', label: L('Покажи на съдиите червената шапка и разкажи за мрежата', 'Show the judges the red cap and tell them about the net'), if: { card: 'goliathCap' }, effects: [{ flag: 'goliathDQ' }] },
      { to: '44', label: L('Дай знак на Ники – време е да каже истината', 'Give Niki a nod – it’s time for her to tell the truth'), if: { card: 'nikiPromise' }, effects: [{ flag: 'goliathDQ' }, { flag: 'nikiBrave' }] },
      { to: '44', label: L('Разкажи на съдиите какво видя в три през нощта', 'Tell the judges what you saw at three in the morning'), if: { card: 'swapPhoto' }, effects: [{ flag: 'goliathDQ' }] },
      { to: '44', label: L('Нямаш доказателства. Мълчи и чакай резултатите.', 'You have no proof. Stay quiet and wait for the results.') }
    ]
  },
  // ======================= NEW: NIKI, THE KEEPER, THE ISLAND =======================
  45: {
    chapter: 2,
    title: L('Момичето с червената шапка', 'The Girl in the Red Cap'),
    art: { time: 'dusk', parts: ['reeds', 'hero', 'niki'] },
    text: [
      P('По пътя покрай стената на язовира виждаш момиче на твоите години. Червена шапка с надпис „ГОЛИАТ“, спининг в ръката и замятания, от които влакното свири. Блесната пада точно до шамандурата на петдесет метра. Пак. И пак.',
        'On the path along the dam wall you see a girl your age. A red cap with “GOLIATH” on it, a lure rod in her hand and casts that make the line whistle. Her spinner lands right next to the buoy fifty metres out. Again. And again.'),
      P('„Ти ли си хлапето на Вито?“ – пита тя, без да се обръща. „Ники. Дядо ми казва, че Вито е мошеник.“ После ти подава спининга с крива усмивка: „Хайде. Едно замятане. Уцелиш ли шамандурата – ще ти повярвам, че не си като него.“',
        '“You’re Vito’s kid, right?” she asks without turning round. “I’m Niki. My grandad says Vito is a cheat.” Then she hands you the rod with a crooked smile: “Go on. One cast. Hit the buoy and I’ll believe you’re not like him.”')
    ],
    tackle: ['rod_spin', 'lure_spinner'],
    steps: [
      { type: 'test', stat: 'skill', success: '46', fail: '47', label: L('Ще уцелиш ли шамандурата?', 'Can you hit the buoy?') }
    ]
  },
  46: {
    chapter: 2,
    title: L('Точно в целта', 'Bullseye'),
    art: { time: 'dusk', parts: ['reeds', 'hero', 'niki', 'splash'] },
    text: [
      P('Дзън! Блесната звънва в металната шамандура. Ники подсвирква. „Не е зле. За новак.“ Взима спининга, откачва блесната и ти я хвърля. „Задръж я. Сребърна, номер три. Костурите я обожават.“',
        'Ding! The spinner clangs off the metal buoy. Niki whistles. “Not bad. For a beginner.” She takes the rod back, unclips the spinner and tosses it to you. “Keep it. Silver, size three. Perch love it.”'),
      P('Докато се обръща да си върви, погледът ѝ пада върху месинговата кукичка на ключодържателя ти. Лицето ѝ се променя. „Не ходи на язовира нощем“, казва тихо. „Сериозно ти говоря.“ И изчезва в здрача.',
        'As she turns to leave, her eyes fall on the brass hook on your key ring. Her face changes. “Don’t go to the reservoir at night,” she says quietly. “I mean it.” And she vanishes into the dusk.')
    ],
    onEnter: [{ item: 'nikiLure' }, { flag: 'nikiRespect' }],
    choices: [
      { to: '17', label: L('Тръгни си с блесната и куп въпроси', 'Leave with the spinner and a head full of questions') }
    ]
  },
  47: {
    chapter: 2,
    title: L('В тръстиката', 'Into the Reeds'),
    art: { time: 'dusk', parts: ['reeds', 'hero', 'niki', 'tangle'] },
    text: [
      P('Блесната описва грациозна дъга… и се забива право в тръстиката. Ники се смее толкова силно, че трябва да седне. После все пак нагазва с ботушите и откачва блесната си.',
        'The spinner draws a graceful arc… and buries itself in the reeds. Niki laughs so hard she has to sit down. Then she wades in anyway and frees her lure.'),
      P('Когато се връща, вижда месинговата кукичка на ключодържателя ти и смехът ѝ секва. „Откъде имаш това? Дядо ми пази стара снимка от ’94. На нея Вито държи точно такава кукичка. И дядо е задраскал лицето му с химикал.“',
        'When she comes back she spots the brass hook on your key ring and her laughter stops dead. “Where did you get that? My grandad keeps an old photo from ’94. In it Vito is holding a hook just like that. And grandad has scribbled out his face with a pen.”'),
      P('Тя не чака отговор. Но докато се отдалечава, два пъти се обръща.', 'She doesn’t wait for an answer. But as she walks away, she looks back twice.')
    ],
    onEnter: [{ patience: 1 }, { flag: 'nikiCurious' }],
    choices: [
      { to: '17', label: L('Запомни всяка дума', 'Remember every word') }
    ]
  },
  48: {
    chapter: 3,
    title: L('Хижата на пазача', 'The Keeper’s Hut'),
    art: { time: 'day', parts: ['hut', 'keeper', 'hero'] },
    text: [
      P('Над стената има килната дървена хижа с покрив от ламарина. Мислиш, че е изоставена – докато вратата не изскърцва и отвътре не излиза старец с бастун и бяло куче. Бай Сандо – пазачът на язовира. От 1971-ва.',
        'Above the dam wall stands a crooked wooden hut with a tin roof. You think it’s abandoned – until the door creaks and an old man with a cane and a white dog steps out. Old Sando – the reservoir keeper. Since 1971.'),
      P('Показваш му картата от бутилката. Той дълго мълчи, после изважда от един сандък дебела тетрадка с подпалени краища. „Кантарната книга от ’94. Аз записвах теглата.“ На страницата на отбор „Вито & Боби“ някой е задраскал цифрите и е написал нови – с друго мастило и чужд почерк. Последната риба е „удвоена“.',
        'You show him the map from the bottle. He is silent for a long time, then pulls a thick notebook with scorched edges from a chest. “The weigh-in book from ’94. I wrote the weights.” On the page for team “Vito & Bobby” someone has crossed out the numbers and written new ones – in different ink and a stranger’s hand. The last fish has been “doubled”.'),
      P('„И още нещо“, казва бай Сандо, докато те изпраща. „През 2002-ра видях Царя да скача под върбата. На устната му светеше нещо жълто. Метал. Като че ли някой вече го е закачвал.“',
        '“And one more thing,” says Old Sando as he sees you out. “In 2002 I saw the King leap under the willow. Something yellow gleamed on his lip. Metal. As if someone had already hooked him once.”')
    ],
    onEnter: [{ card: 'logbook' }],
    tip: 'weather',
    choices: [
      { to: '27', label: L('Снимай страницата и тичай към града', 'Photograph the page and run to town') }
    ]
  },
  49: {
    chapter: 4,
    title: L('Островът', 'The Island'),
    art: { time: 'storm', parts: ['rain', 'island', 'capsized'] },
    text: [
      P('Седмица преди маратона. Внезапен северняк гони бели гребени по язовира. От брега виждаш малка лодка близо до острова – и червена шапка. Една вълна. Втора. Лодката се преобръща.',
        'A week before the marathon. A sudden north wind whips white crests across the reservoir. From the bank you see a small boat near the island – and a red cap. One wave. A second. The boat flips over.'),
      P('Ники се е вкопчила в преобърнатото дъно. Вятърът я отнася към бента. Наоколо няма никой друг.',
        'Niki is clinging to the upturned hull. The wind is pushing her towards the weir. There’s no one else around.'),
      P('Лодката на Вито е вързана на кея, а в нея има спасителни жилетки.', 'Vito’s boat is tied at the jetty, with life jackets inside.')
    ],
    tip: 'safety',
    choices: [
      { label: L('Облечи жилетка, скочи в лодката и греби към нея (Сръчност)', 'Put on a life jacket, jump in the boat and row to her (Skill)'), test: { stat: 'skill', success: '50', fail: '51', failEffects: [{ energy: -2 }] } },
      { to: '51', label: L('Хвърли спасителния пояс и звънни на 112', 'Throw the lifebuoy and call 112') }
    ]
  },
  50: {
    chapter: 4,
    title: L('Обещание на брега', 'A Promise on the Shore'),
    art: { time: 'dusk', parts: ['reeds', 'hero', 'niki', 'campfire'] },
    text: [
      P('Хващаш я за ръката точно преди следващата вълна. Издърпваш я в лодката, мокра, трепереща и бясна на себе си. На брега Вито я завива в якето си и пали огън, без да пита нищо.',
        'You grab her hand just before the next wave. You haul her into the boat – soaked, shivering and furious with herself. On the bank Vito wraps her in his jacket and lights a fire without asking a thing.'),
      P('„Дядо ме прати да разпъна торба на острова“, казва тя накрая, с поглед в пламъците. „Пак ще го направи. Като през ’94. Баща ми ми е разказвал – тогава е бил на седем и е видял всичко.“',
        '“Grandad sent me to set up a sack by the island,” she finally says, staring into the flames. “He’s going to do it again. Like in ’94. My dad told me – he was seven and saw everything.”'),
      P('Тя те поглежда право в очите. „Ти ми спаси живота. Когато дойде моментът, ще кажа истината. Обещавам.“',
        'She looks you straight in the eye. “You saved my life. When the time comes, I’ll tell the truth. I promise.”')
    ],
    onEnter: [{ energy: -2 }, { card: 'nikiPromise' }, { flag: 'nikiFriend' }],
    choices: [
      { to: '31', label: L('Към маратона', 'On to the marathon') }
    ]
  },
  51: {
    chapter: 4,
    title: L('Чужди ръце', 'Other Hands'),
    art: { time: 'storm', parts: ['rain', 'island', 'boatWater'] },
    text: [
      P('Поясът пада на метри от нея. Тя го хваща. Двадесет безкрайни минути по-късно спасителна лодка с жълти светлини я изважда от водата.',
        'The lifebuoy lands a few metres from her. She grabs it. Twenty endless minutes later a rescue boat with yellow lights pulls her out of the water.'),
      P('На кея вече чака Гошо Голиата. Той я дърпа към джипа, без дори да те погледне. Ники се обръща веднъж и беззвучно казва: „Благодаря.“',
        'Gosho Goliath is already waiting at the jetty. He pulls her towards his jeep without even glancing at you. Niki turns round once and silently mouths: “Thank you.”')
    ],
    onEnter: [{ flag: 'nikiOwes' }],
    choices: [
      { to: '31', label: L('Към маратона', 'On to the marathon') }
    ]
  },
  52: {
    chapter: 5,
    title: L('Час 40: Гласове в тъмното', 'Hour 40: Voices in the Dark'),
    art: { time: 'night', parts: ['stars', 'moon', 'tent', 'lights'] },
    text: [
      P('Тиха нощ. Някъде откъм сектор 1 се чуват приглушени гласове и плясък на гребла.',
        'A still night. From somewhere near peg 1 come muffled voices and the splash of oars.'),
      P('Шумолене в храстите – и пред палатката изниква Ники с изгасен челник. Подава ти сгънат лист: ръчно начертана карта на дъното пред сектора ти – чакълести гърбици, коренища, ямата, в която шараните спят. „Цяла зима съм мерила с маркер“, шепне тя. „В три ще местят торбата. Внимавай.“',
        'A rustle in the bushes – and Niki appears at your tent with her head torch off. She hands you a folded sheet: a hand-drawn map of the bottom in front of your peg – gravel bars, roots, the hollow where the carp sleep. “I spent all winter plumbing it with a marker,” she whispers. “At three they’ll move the sack. Be careful.”', { flag: 'nikiFriend' }),
      P('Сещаш се за погледа на Ники на кея. Каквото и да става там – тя знае.', 'You remember Niki’s look at the jetty. Whatever is going on over there – she knows.', { flag: 'nikiOwes' })
    ],
    onEnter: [{ hours: 40 }],
    choices: [
      { to: '36', label: L('Вземи картата на Ники и захрани по нея', 'Take Niki’s map and bait up by it'), if: { flag: 'nikiFriend' }, effects: [{ card: 'nikiMap' }] },
      { label: L('Остани буден до три и наблюдавай сектор 1 (Търпение)', 'Stay awake until three and watch peg 1 (Patience)'), test: { stat: 'patience', success: '53', fail: '36', failEffects: [{ energy: -1 }] } },
      { to: '36', label: L('Спи – утре е дълъг ден', 'Sleep – tomorrow is a long day'), effects: [{ energy: 2 }] }
    ]
  },
  53: {
    chapter: 5,
    title: L('Три часа през нощта', 'Three in the Morning'),
    art: { time: 'night', parts: ['stars', 'willow', 'boatWater', 'goliath'] },
    text: [
      P('Броиш звездите, щипеш се по ръката, пиеш студен чай. В 3:04 тъмна лодка без светлини се плъзга към тръстиката до сектор 1. Двама мъже вадят огромна мрежеста торба – пълна с шарани – и я връзват под водата, точно пред въдиците на „Голиат“.',
        'You count stars, pinch your arm, drink cold tea. At 3:04 a dark boat with no lights glides towards the reeds by peg 1. Two men haul out a huge mesh sack – full of carp – and tie it underwater, right in front of Goliath’s rods.'),
      P('Телефонът ти е на нощен режим. Снимката е зърнеста, но червената шапка и торбата се виждат ясно. Часът е изписан в ъгъла.',
        'Your phone is in night mode. The photo is grainy, but the red cap and the sack are clearly visible. The time is printed in the corner.')
    ],
    onEnter: [{ card: 'swapPhoto' }, { energy: -1 }],
    choices: [
      { to: '36', label: L('Прибери телефона и легни за час', 'Put the phone away and lie down for an hour') }
    ]
  },
  44: {
    chapter: 5,
    title: L('Час 100: Сребърният шаран', 'Hour 100: The Silver Carp'),
    art: { time: 'day', parts: ['flags', 'podium', 'trophy'] },
    text: [
      P('Сирената изревава за последен път. 100 часа. Брегът утихва. Главният съдия се качва на подиума с листа с резултатите.',
        'The siren wails one last time. 100 hours. The bank falls silent. The chief judge climbs the podium with the results sheet.'),
      P('Инспектор Стоянова и двама полицаи вадят от тръстиката торба, пълна с шарани. В устата на рибите на „Голиат“ има оловни сачми. Точно като през ’94. Отбор „Голиат“ е дисквалифициран, а Кирчо разказва пред всички истината за онази нощ. Тълпата ръкопляска на Вито и Боби.',
        'Inspector Stoyanova and two police officers pull a sack full of carp from the reeds. Goliath’s fish have lead shot in their mouths. Just like in ’94. Team “Goliath” is disqualified, and Kircho tells everyone the truth about that night. The crowd applauds Vito and Bobby.', { flag: 'goliathDQ' }),
      P('Пред всички Ники сваля червената шапка на дядо си и я оставя на масата на съдиите. „Аз съм Николета Генчева. И повече няма да мълча.“ Гошо Голиата пребледнява. За първи път от тридесет години някой от семейството му казва „не“.',
        'In front of everyone Niki takes off her grandfather’s red cap and lays it on the judges’ table. “I’m Nikoleta Gencheva. And I won’t stay quiet any more.” Gosho Goliath turns pale. For the first time in thirty years someone in his own family says “no”.', { flag: 'nikiBrave' }),
      P('Гошо Голиата вдига купата за най-тежка риба и се хили. Но ти знаеш истината – и някой ден всички ще я научат.',
        'Gosho Goliath raises the heaviest-fish cup and smirks. But you know the truth – and one day everyone will.', { notFlag: 'goliathDQ' })
    ],
    onEnter: [{ hours: 100 }],
    ending: true
  }
}

export const START_SECTION = '1'
