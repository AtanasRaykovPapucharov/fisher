// Rules page content (bilingual)
const L = (bg, en) => ({ bg, en })

export const RULES = [
  {
    id: 'book', icon: 'menu_book',
    title: L('Как се чете тази книга', 'How to read this book'),
    body: [
      L('Това не е обикновена книга. Историята е разделена на номерирани параграфи (§). В края на всеки параграф ти избираш какво да направиш – и така пишеш собствената си история.',
        'This isn’t an ordinary book. The story is split into numbered sections (§). At the end of each section you choose what to do – and so you write your own story.'),
      L('Някои избори са заключени 🔒 – отключват се само ако имаш нужната карта или предмет, или ако по-рано в историята е направен определен избор. Затова внимавай и събирай улики!',
        'Some choices are locked 🔒 – they open only if you hold the right card or item, or made a certain choice earlier. So pay attention and collect clues!')
    ]
  },
  {
    id: 'stats', icon: 'insights',
    title: L('Твоите качества', 'Your abilities'),
    body: [
      L('В началото хвърляш заровете и определяш четири качества: Сръчност (1 зар + 6), Търпение (1 зар + 6), Късмет (1 зар + 6) и Енергия (2 зара + 12).',
        'At the start you roll dice to set four abilities: Skill (1 die + 6), Patience (1 die + 6), Luck (1 die + 6) and Energy (2 dice + 12).'),
      L('Качествата се променят по време на играта – растат, когато се учиш, и падат при умора или страх. Сръчност, Търпение и Късмет не могат да надхвърлят началната си стойност с повече от 3, а Енергията – никога над началната.',
        'Abilities change during the game – they grow as you learn and drop when you’re tired or scared. Skill, Patience and Luck can’t rise more than 3 above their starting value, and Energy never above its starting value.')
    ],
    stats: true
  },
  {
    id: 'tests', icon: 'casino',
    title: L('Тестове', 'Tests'),
    body: [
      L('Когато книгата поиска тест (например „Тест за Търпение“), хвърляш 2 зара. Ако сборът е по-малък или равен на качеството ти – успех! Ако е по-голям – неуспех.',
        'When the book asks for a test (e.g. “Patience test”), roll 2 dice. If the total is less than or equal to your ability – success! If it’s higher – failure.'),
      L('Две единици (2) винаги са успех, две шестици (12) винаги са провал. Всеки тест за Късмет намалява Късмета ти с 1 – съдбата не е безкрайна.',
        'Double one (2) always succeeds, double six (12) always fails. Every Luck test lowers your Luck by 1 – fate isn’t endless.')
    ]
  },
  {
    id: 'fight', icon: 'phishing',
    title: L('Борба с рибата', 'Fighting a fish'),
    body: [
      L('Всяка риба има Сила и Издръжливост. Във всеки рунд избираш: „Навивай!“ – хвърляш 2 зара + Сръчност + бонуси срещу 2 зара + Сила на рибата. Ако спечелиш, рибата губи 2 точки Издръжливост. Ако загубиш, опънът на влакното расте с 2, ти губиш 1 Енергия, а рибата – 1 Издръжливост (тя се изморява, докато тегли срещу фрикциона). При равенство рибата губи 1.',
        'Every fish has Strength and Stamina. Each round you choose: “Reel in!” – roll 2 dice + Skill + bonuses vs 2 dice + the fish’s Strength. Win, and the fish loses 2 Stamina. Lose, and line tension rises by 2, you lose 1 Energy and the fish loses 1 Stamina (it tires pulling against the drag). On a tie the fish loses 1.'),
      L('„Отпусни“ намалява опъна с 2, но рибата си почива и си връща 1 Издръжливост. Ако опънът достигне границата на влакното – то се скъсва. Ако Енергията ти падне до 0 – рибата печели.',
        '“Give line” lowers tension by 2, but the fish rests and recovers 1 Stamina. If tension reaches your line’s limit – it snaps. If your Energy drops to 0 – the fish wins.'),
      L('Риба над 6 кг се изважда сигурно само с кеп. Без кеп трябва да издържиш тест за Късмет.',
        'A fish over 6 kg can only be landed safely with a landing net. Without one you must pass a Luck test.')
    ]
  },
  {
    id: 'cards', icon: 'style',
    title: L('Карти на рибаря', 'Angler cards'),
    body: [
      L('По пътя ще намираш карти: умения, спомени, улики и доказателства. Картите в ръката ти дават постоянни бонуси (например +1 в боя) и отключват избори.',
        'Along the way you’ll find cards: skills, memories, clues and evidence. Cards in your hand give permanent bonuses (e.g. +1 in fights) and unlock choices.'),
      L('Всяка открита карта влиза в колекцията ти завинаги. Можеш ли да събереш всички 22 – включително трите легендарни?',
        'Every card you discover joins your collection forever. Can you collect all 22 – including the three legendary ones?')
    ]
  },
  {
    id: 'gear', icon: 'backpack',
    title: L('Екипировка и пари', 'Gear and money'),
    body: [
      L('Започваш с 20 лв. от рождения ден. В магазина на Кирчо ще избираш какво да купиш – дюшек, кеп, аларми, бивак… Не можеш да имаш всичко, затова мисли напред.',
        'You start with 20 lv of birthday money. In Kircho’s shop you’ll choose what to buy – mat, net, alarms, bivvy… You can’t have everything, so think ahead.'),
      L('Някои предмети (енергийни барове) се използват еднократно от Дневника.',
        'Some items (energy bars) can be used once from the Journal.')
    ]
  },
  {
    id: 'marathon', icon: 'timer',
    title: L('100-часовият маратон', 'The 100-hour marathon'),
    body: [
      L('Финалът е голям маратон. Теглиш жребий за сектор, а в различни часове теглиш карти на събития – буря, чапла крадла, баница от леля Роза… Броят се само шарани (обикновен, огледален и бял амур). Всички риби се пускат обратно.',
        'The finale is a great marathon. You draw a peg, and at certain hours you draw event cards – a storm, a thieving heron, Aunt Rosa’s banitsa… Only carp count (common, mirror and grass carp). All fish are released.'),
      L('Накрая се сравнява общото тегло на улова ти с другите отбори. Но най-голямата награда може би не е купата…',
        'At the end your total catch weight is compared with the other teams. But maybe the greatest prize isn’t the trophy…')
    ]
  },
  {
    id: 'save', icon: 'save',
    title: L('Запазване', 'Saving'),
    body: [
      L('Играта се запазва автоматично в браузъра ти. Затвори я и се върни, когато поискаш – ще продължиш от същия параграф.',
        'The game saves automatically in your browser. Close it and come back whenever you like – you’ll continue from the same section.')
    ]
  },
  {
    id: 'real', icon: 'park',
    title: L('Истински риболов', 'Real fishing'),
    body: [
      L('Всичко за такъмите, рибите и съветите в тази книга е истинско. Но в реалния живот: ходи на риба с възрастен, носи спасителна жилетка в лодка, пази се от електропроводи и винаги пускай рибата внимателно.',
        'Everything about tackle, fish and tips in this book is real. But in real life: fish with an adult, wear a life jacket in a boat, stay away from power lines and always release fish with care.')
    ]
  }
]
