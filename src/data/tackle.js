// Tackle encyclopedia. Each item id has a matching illustration in src/art/tackleArt.js

export const TACKLE_CATEGORIES = [
  { id: 'rods', icon: 'straighten', name: { bg: 'Въдици', en: 'Rods' } },
  { id: 'reels', icon: 'settings', name: { bg: 'Макари', en: 'Reels' } },
  { id: 'lines', icon: 'gesture', name: { bg: 'Влакна', en: 'Lines' } },
  { id: 'hooks', icon: 'phishing', name: { bg: 'Кукички', en: 'Hooks' } },
  { id: 'weights', icon: 'fitness_center', name: { bg: 'Тежести и хранилки', en: 'Weights & feeders' } },
  { id: 'floats', icon: 'water_drop', name: { bg: 'Плувки', en: 'Floats' } },
  { id: 'lures', icon: 'auto_awesome', name: { bg: 'Изкуствени примамки', en: 'Lures' } },
  { id: 'baits', icon: 'restaurant', name: { bg: 'Стръв и храни', en: 'Baits & feed' } },
  { id: 'gear', icon: 'backpack', name: { bg: 'Аксесоари', en: 'Accessories' } }
]

export const TACKLE = [
  // ---------- RODS ----------
  {
    id: 'rod_tele', cat: 'rods',
    name: { bg: 'Телескопична въдица', en: 'Telescopic rod' },
    spec: { bg: 'Дължина 3–6 м · акция бърза/средна', en: 'Length 3–6 m · fast/medium action' },
    desc: {
      bg: 'Сгъва се като антена в къс калъф – идеална първа въдица за плувка. Лека е и лесно се носи с колело или в раница.',
      en: 'Collapses like an antenna into a short tube – the perfect first rod for float fishing. Light, easy to carry by bike or in a backpack.'
    },
    tips: {
      bg: ['Разпъвай колената от върха към дръжката и не ги „заключвай“ с усукване.', 'След риболов я подсуши разпъната – пясъкът в колената ги драска.'],
      en: ['Extend the sections from the tip down and never twist-lock them.', 'Dry it extended after fishing – grit inside scratches the sections.']
    }
  },
  {
    id: 'rod_feeder', cat: 'rods',
    name: { bg: 'Фидер въдица', en: 'Feeder rod' },
    spec: { bg: '3,3–4,2 м · 2–3 сменяеми върха', en: '3.3–4.2 m · 2–3 interchangeable quiver tips' },
    desc: {
      bg: 'Тънкият цветен връх е сигнализаторът: при кълване той потрепва и се огъва. Хвърля хранилка със захранка точно на едно място.',
      en: 'The thin coloured quiver tip is your bite indicator – it twitches and bends on a bite. It casts a feeder full of groundbait to the exact same spot.'
    },
    tips: {
      bg: ['Сложи въдицата почти успоредно на брега, за да виждаш върха на фона на водата.', 'Мек връх за спокойна вода, по-твърд – за течение и вятър.'],
      en: ['Set the rod almost parallel to the bank so the tip shows against the water.', 'Soft tip for still water, stiffer tip for current and wind.']
    }
  },
  {
    id: 'rod_carp', cat: 'rods',
    name: { bg: 'Шаранджийска въдица', en: 'Carp rod' },
    spec: { bg: '3,6–3,9 м · тест 2,75–3,5 lb', en: '3.6–3.9 m · 2.75–3.5 lb test curve' },
    desc: {
      bg: 'Мощна, но „прощаваща“ въдица с широки водачи. Хвърля тежки олова далеч и омекотява бесните напъни на големия шаран.',
      en: 'A powerful yet forgiving rod with wide rings. It casts heavy leads far and cushions the wild runs of big carp.'
    },
    tips: {
      bg: ['Тестовата крива (lb) показва каква сила огъва въдицата на 90°.', 'При борба дръж въдицата високо и встрани – огъването работи за теб.'],
      en: ['The test curve (lb) is the weight that bends the rod to 90°.', 'Keep the rod high and to the side when fighting – the bend works for you.']
    }
  },
  {
    id: 'rod_spin', cat: 'rods',
    name: { bg: 'Спининг', en: 'Spinning rod' },
    spec: { bg: '1,8–2,7 м · акция 5–30 г', en: '1.8–2.7 m · casting weight 5–30 g' },
    desc: {
      bg: 'Лека и чувствителна въдица за активен риболов с изкуствени примамки. Ходиш по брега и търсиш хищника.',
      en: 'A light, sensitive rod for active lure fishing. You walk the bank and hunt the predators.'
    },
    tips: {
      bg: ['Подбирай примамки в рамките на посочената акция – иначе рискуваш счупване.', 'Чувствителният бланк предава всяко докосване до пръстите ти.'],
      en: ['Pick lures within the rated casting weight – or risk breaking the rod.', 'A sensitive blank sends every touch straight to your fingers.']
    }
  },
  // ---------- REELS ----------
  {
    id: 'reel_spin', cat: 'reels',
    name: { bg: 'Безинерционна макара', en: 'Spinning (fixed-spool) reel' },
    spec: { bg: 'Размер 2000–4000 · с преден фрикцион', en: 'Size 2000–4000 · front drag' },
    desc: {
      bg: 'Шпулата стои неподвижно, а влакното се навива от въртящ се ротор. Лесна за всеки начинаещ и почти не прави „бради“.',
      en: 'The spool stays still while a rotor winds the line. Easy for beginners and rarely tangles.'
    },
    tips: {
      bg: ['Пълни шпулата до 2 мм под ръба – нито повече, нито по-малко.', 'Фрикционът (аварийната спирачка) се настройва на около 1/3 от здравината на влакното.'],
      en: ['Fill the spool to about 2 mm below the lip – no more, no less.', 'Set the drag to roughly 1/3 of the line’s breaking strain.']
    }
  },
  {
    id: 'reel_baitrunner', cat: 'reels',
    name: { bg: 'Макара със свободен ход', en: 'Free-spool (baitrunner) reel' },
    spec: { bg: 'Размер 5000–6000 · задна система за свободен ход', en: 'Size 5000–6000 · rear free-spool system' },
    desc: {
      bg: 'Включиш ли свободния ход, рибата може да вземе стръвта и да тегли влакно, без да издърпа въдицата във водата. Задължителна за шаран.',
      en: 'With free-spool on, a fish can take the bait and pull line without dragging your rod into the water. A must for carp.'
    },
    tips: {
      bg: ['При засечка завърти манивелата – свободният ход се изключва автоматично.', 'Не оставяй въдица без свободен ход, ако не стоиш до нея!'],
      en: ['Turn the handle on a take – the free-spool switches off automatically.', 'Never leave a rod without free-spool if you are not right next to it!']
    }
  },
  {
    id: 'reel_baitcast', cat: 'reels',
    name: { bg: 'Мултипликатор', en: 'Baitcasting reel' },
    spec: { bg: 'С магнитна или центробежна спирачка', en: 'Magnetic or centrifugal brake' },
    desc: {
      bg: 'Седи върху въдицата и шпулата се върти при хвърляне. Прецизен и мощен, но изисква практика с палеца.',
      en: 'Sits on top of the rod and the spool spins during the cast. Precise and powerful, but your thumb needs practice.'
    },
    tips: {
      bg: ['Спирай шпулата с палец точно когато примамката падне във водата.', 'Започни с по-силна спирачка и я намалявай постепенно.'],
      en: ['Stop the spool with your thumb the moment the lure hits the water.', 'Start with a strong brake setting and reduce it step by step.']
    }
  },
  // ---------- LINES ----------
  {
    id: 'line_mono', cat: 'lines',
    name: { bg: 'Монофилно влакно', en: 'Monofilament line' },
    spec: { bg: '0,14–0,35 мм · разтеглив', en: '0.14–0.35 mm · stretchy' },
    desc: {
      bg: 'Класиката. Разтяга се леко и действа като амортисьор при резки напъни. Евтино и лесно се връзва.',
      en: 'The classic. It stretches slightly and acts as a shock absorber on sudden runs. Cheap and easy to knot.'
    },
    tips: {
      bg: ['Сменяй го всеки сезон – слънцето го прави крехко.', 'Навлажни възела, преди да го стегнеш – триенето го изгаря.'],
      en: ['Replace it every season – sunlight makes it brittle.', 'Wet the knot before tightening – friction burns it.']
    }
  },
  {
    id: 'line_braid', cat: 'lines',
    name: { bg: 'Плетено влакно', en: 'Braided line' },
    spec: { bg: '0,08–0,20 мм · почти без разтегливост', en: '0.08–0.20 mm · almost zero stretch' },
    desc: {
      bg: 'Изплетено от много тънки нишки – тънко и изключително здраво. Предава всяко докосване, затова е любимо на спининг рибарите.',
      en: 'Woven from many thin fibres – thin and incredibly strong. It transmits every touch, so lure anglers love it.'
    },
    tips: {
      bg: ['Използвай повод от флуорокарбон – плетеното се вижда във водата.', 'Връзвай с възел Паломар – плетеното се изплъзва от простите възли.'],
      en: ['Add a fluorocarbon leader – braid is visible in the water.', 'Tie a Palomar knot – braid slips out of simple knots.']
    }
  },
  {
    id: 'line_fluoro', cat: 'lines',
    name: { bg: 'Флуорокарбон', en: 'Fluorocarbon' },
    spec: { bg: 'За поводи · почти невидим', en: 'For leaders · nearly invisible' },
    desc: {
      bg: 'Пречупва светлината почти като водата, затова рибата трудно го вижда. Твърд и устойчив на триене в камъни и миди.',
      en: 'Refracts light almost like water, so fish barely see it. Stiff and resistant to abrasion on rocks and mussels.'
    },
    tips: {
      bg: ['Идеален за поводи 30–80 см пред примамката или кукичката.', 'По-твърд е – стягай възлите бавно и внимателно.'],
      en: ['Perfect for 30–80 cm leaders in front of the lure or hook.', 'It is stiffer – tighten knots slowly and carefully.']
    }
  },
  // ---------- HOOKS ----------
  {
    id: 'hook_single', cat: 'hooks',
    name: { bg: 'Единична кукичка', en: 'Single hook' },
    spec: { bg: 'Размери №2–№18 · по-голям номер = по-малка кукичка', en: 'Sizes #2–#18 · bigger number = smaller hook' },
    desc: {
      bg: 'Основната кукичка. Части: ухо (или лопатка), стъбло, извивка, острие и контра (зъбче, което пречи на рибата да се откачи).',
      en: 'The basic hook. Parts: eye (or spade), shank, bend, point and barb (a small tooth that stops the fish slipping off).'
    },
    tips: {
      bg: ['№14–16 за бели червеи и дребна риба, №6–10 за царевица и шаран.', 'Тъпа кукичка = изпусната риба. Провери острието върху нокътя си.'],
      en: ['#14–16 for maggots and small fish, #6–10 for corn and carp.', 'A blunt hook = a lost fish. Test the point on your thumbnail.']
    }
  },
  {
    id: 'hook_barbless', cat: 'hooks',
    name: { bg: 'Кукичка без контра', en: 'Barbless hook' },
    spec: { bg: 'Задължителна на много състезания', en: 'Mandatory at many competitions' },
    desc: {
      bg: 'Без зъбчето кукичката излиза лесно и почти не наранява рибата. Изисква постоянно опънато влакно по време на борбата.',
      en: 'Without the barb the hook slides out easily and barely harms the fish. It requires a tight line throughout the fight.'
    },
    tips: {
      bg: ['Нямаш такава? Притисни контрата с клещи.', 'Не давай „хлабина“ на рибата – опънатото влакно държи кукичката.'],
      en: ['Don’t have one? Flatten the barb with pliers.', 'Never give the fish slack – a tight line keeps the hook in.']
    }
  },
  {
    id: 'hook_carp', cat: 'hooks',
    name: { bg: 'Шаранджийска кукичка', en: 'Wide-gape carp hook' },
    spec: { bg: '№4–№8 · извито навътре острие', en: '#4–#8 · in-turned point' },
    desc: {
      bg: 'Широка извивка и здрава тел. Използва се с „косъм“ – стръвта виси на тънка нишка зад кукичката, а голата кукичка се забива сама.',
      en: 'A wide bend and strong wire. Used with a “hair” – the bait hangs on a thin strand behind the hook, so the bare hook sets itself.'
    },
    tips: {
      bg: ['Монтажът „косъм“ е изобретен през 80-те и промени шаранджийството завинаги.', 'Тежко олово + косъм = самозасичане.'],
      en: ['The hair rig was invented in the 1980s and changed carp fishing forever.', 'Heavy lead + hair rig = self-hooking.']
    }
  },
  {
    id: 'hook_treble', cat: 'hooks',
    name: { bg: 'Тройна кукичка', en: 'Treble hook' },
    spec: { bg: 'На воблери и клатушки', en: 'On crankbaits and spoons' },
    desc: {
      bg: 'Три кукички на едно стъбло – за хищници, които атакуват примамката бързо. Изисква внимание при откачане.',
      en: 'Three hooks on one shank – for predators that strike fast. Unhook carefully.'
    },
    tips: {
      bg: ['Винаги вади с форцепс, никога с пръсти.', 'При риболов „хвани и пусни“ можеш да смениш тройната кукичка с единична.'],
      en: ['Always unhook with forceps, never your fingers.', 'For catch-and-release you can swap the treble for a single hook.']
    }
  },
  // ---------- WEIGHTS ----------
  {
    id: 'sinker_split', cat: 'weights',
    name: { bg: 'Сачми', en: 'Split shot' },
    spec: { bg: 'Малки разрязани топчета олово/волфрам', en: 'Small split balls of lead-free alloy or tungsten' },
    desc: {
      bg: 'Стискат се върху влакното и „натоварват“ плувката, така че да стои изправена и над водата да се вижда само върхът.',
      en: 'Pinched onto the line to “shot” the float so it stands upright with only its tip above the water.'
    },
    tips: {
      bg: ['Подреди ги като стълба – по-тежките горе, по-леките към кукичката.', 'Стискай с пръсти или с мека клещичка – не наранявай влакното.'],
      en: ['Arrange them like a ladder – heavier up top, lighter towards the hook.', 'Pinch with fingers or soft pliers – don’t damage the line.']
    }
  },
  {
    id: 'sinker_olive', cat: 'weights',
    name: { bg: 'Плъзгаща тежест „маслинка“', en: 'Sliding olive lead' },
    spec: { bg: 'С отвор по средата · 5–40 г', en: 'Hollow centre · 5–40 g' },
    desc: {
      bg: 'Влакното минава през нея, така че рибата тегли стръвта, без да усеща тежестта. Спира се със стопер или мънисто.',
      en: 'The line runs through it, so the fish pulls the bait without feeling the weight. Stop it with a bead or stopper.'
    },
    tips: {
      bg: ['Сложи гумено мънисто между тежестта и възела – пази го.', 'Добра е за дъно с течение и за предпазливи риби.'],
      en: ['Put a rubber bead between lead and knot to protect it.', 'Great for flowing water and wary fish.']
    }
  },
  {
    id: 'sinker_pear', cat: 'weights',
    name: { bg: 'Олово „круша“', en: 'Pear / distance lead' },
    spec: { bg: '60–120 г · аеродинамична форма', en: '60–120 g · aerodynamic shape' },
    desc: {
      bg: 'Тежкото олово на шаранджията. Лети далеч и стабилно, а когато рибата вземе стръвта, помага на кукичката да се забие сама.',
      en: 'The carp angler’s heavy lead. It flies far and steady, and helps the hook set itself when a fish picks up the bait.'
    },
    tips: {
      bg: ['Използвай безопасна клипса – при скъсване оловото пада и рибата не влачи тежест.', 'По-тежко олово = по-сигурно самозасичане.'],
      en: ['Use a safety lead clip – if the line snaps, the lead drops off, so no fish has to tow it around.', 'Heavier lead = more reliable self-hooking.']
    }
  },
  {
    id: 'sinker_method', cat: 'weights',
    name: { bg: 'Метод хранилка', en: 'Method feeder' },
    spec: { bg: 'Отворена рамка с тежест отдолу', en: 'Open frame with weighted base' },
    desc: {
      bg: 'Пълниш я с влажна захранка чрез калъпче и притискаш стръвта отгоре. На дъното храната се разпада, а кукичката е точно в средата на купчинката.',
      en: 'You pack it with damp groundbait using a mould and press the bait on top. On the bottom the food breaks down – with your hook right in the middle of the pile.'
    },
    tips: {
      bg: ['Къс повод 8–12 см = кукичката е до храната.', 'Хвърляй на едно и също място – използвай клипса на шпулата.'],
      en: ['A short 8–12 cm hooklink keeps the hook next to the food.', 'Cast to the same spot every time – use the spool line clip.']
    }
  },
  {
    id: 'sinker_cage', cat: 'weights',
    name: { bg: 'Хранилка-кошница', en: 'Cage feeder' },
    spec: { bg: 'Метална мрежа · 20–80 г', en: 'Wire mesh · 20–80 g' },
    desc: {
      bg: 'Пълни се със захранка и бели червеи. При удар в дъното храната излиза и създава ароматно облаче около стръвта.',
      en: 'Filled with groundbait and maggots. When it hits the bottom the food spills out and makes a tasty cloud around the bait.'
    },
    tips: {
      bg: ['Първите 10 хвърляния са „захранване“ – после чакай кълване.', 'Дълъг повод (50–100 см) за предпазливи риби.'],
      en: ['The first 10 casts are “feeding” – then wait for a bite.', 'A long hooklink (50–100 cm) for wary fish.']
    }
  },
  // ---------- FLOATS ----------
  {
    id: 'float_waggler', cat: 'floats',
    name: { bg: 'Вагглер', en: 'Waggler' },
    spec: { bg: 'Закрепва се само отдолу · 2–8 г', en: 'Attached bottom-end only · 2–8 g' },
    desc: {
      bg: 'Дълга плувка, закрепена само за долния край. Лети далеч и е стабилна при вятър в стояща вода.',
      en: 'A long float fixed only at its base. Casts far and stays steady in wind on still water.'
    },
    tips: {
      bg: ['Потопи влакното под водата, за да не го дърпа вятърът.', 'Ярък връх (оранжев/жълт) се вижда най-добре срещу светлото небе.'],
      en: ['Sink the line below the surface so the wind can’t drag it.', 'A bright tip (orange/yellow) shows best against a bright sky.']
    }
  },
  {
    id: 'float_stick', cat: 'floats',
    name: { bg: 'Стик (клечка)', en: 'Stick float' },
    spec: { bg: 'Закрепва се горе и долу · за течение', en: 'Fixed top and bottom · for flowing water' },
    desc: {
      bg: 'Класическа плувка за реки. Пуска стръвта естествено надолу по течението, а ти я водиш с въдицата.',
      en: 'The classic river float. It carries the bait naturally downstream while you guide it with the rod.'
    },
    tips: {
      bg: ['Задържай леко плувката – стръвта тръгва пред нея като жива.', 'Подхранвай малко и често.'],
      en: ['Hold the float back slightly – the bait moves ahead like it’s alive.', 'Feed little and often.']
    }
  },
  {
    id: 'float_pole', cat: 'floats',
    name: { bg: 'Плувка „капка“', en: 'Pole / teardrop float' },
    spec: { bg: '0,2–2 г · много чувствителна', en: '0.2–2 g · very sensitive' },
    desc: {
      bg: 'Мъничка плувка с тънка антена. Показва и най-плахото кълване на каракуда и червеноперка.',
      en: 'A tiny float with a thin antenna. It shows even the shyest crucian or rudd bite.'
    },
    tips: {
      bg: ['Натовари я така, че да стърчи само 3–5 мм от антената.', 'При „повдигане“ на плувката – засичай! Рибата е вдигнала тежестта.'],
      en: ['Shot it so only 3–5 mm of the antenna shows.', 'If the float lifts – strike! A fish has lifted the shot.']
    }
  },
  {
    id: 'float_bubble', cat: 'floats',
    name: { bg: 'Топче (бобър)', en: 'Bobber' },
    spec: { bg: 'Кръгла пластмасова плувка с щипка', en: 'Round plastic float with a clip' },
    desc: {
      bg: 'Най-простата плувка – щипваш я на влакното и можеш да ловиш. Чудесна за деца и за риболов на кратко разстояние.',
      en: 'The simplest float – clip it on the line and you’re fishing. Great for kids and close-range fishing.'
    },
    tips: {
      bg: ['По-малкото топче = по-малко съпротивление при кълване.', 'Подходящо е за червей близо до брега.'],
      en: ['A smaller bobber = less resistance on the bite.', 'Ideal for a worm close to the bank.']
    }
  },
  // ---------- LURES ----------
  {
    id: 'lure_spinner', cat: 'lures',
    name: { bg: 'Въртяща блесна', en: 'Spinner' },
    spec: { bg: 'Размери 0–5 · 2–15 г', en: 'Sizes 0–5 · 2–15 g' },
    desc: {
      bg: 'Металното листо се върти около оста и създава вибрации и проблясъци. Неустоима за костур и пъстърва.',
      en: 'The metal blade spins around a wire, creating flashes and vibration. Irresistible to perch and trout.'
    },
    tips: {
      bg: ['Навивай толкова бавно, че листото едва да продължава да се върти.', 'Сребристо при слънце, златисто при облачно.'],
      en: ['Retrieve just fast enough for the blade to keep spinning.', 'Silver in sunshine, gold on cloudy days.']
    }
  },
  {
    id: 'lure_spoon', cat: 'lures',
    name: { bg: 'Клатушка', en: 'Spoon' },
    spec: { bg: 'Извита метална пластина · 5–40 г', en: 'Curved metal plate · 5–40 g' },
    desc: {
      bg: 'Прилича на лъжичка без дръжка и се клатушка като ранена рибка. Хвърля се много далеч.',
      en: 'Looks like a spoon without a handle and wobbles like an injured fish. Casts very far.'
    },
    tips: {
      bg: ['Прави паузи – щуката често атакува при падането.', 'Сложи вертлюг, за да не усукваш влакното.'],
      en: ['Pause often – pike frequently strike as it flutters down.', 'Add a swivel to stop line twist.']
    }
  },
  {
    id: 'lure_wobbler', cat: 'lures',
    name: { bg: 'Воблер', en: 'Crankbait (wobbler)' },
    spec: { bg: 'С „устна“ за потапяне · плаващ/потъващ', en: 'With a diving lip · floating/sinking' },
    desc: {
      bg: 'Твърда рисувана рибка с пластмасова устна. Колкото по-голяма е устната, толкова по-дълбоко се гмурка.',
      en: 'A hard painted fish with a plastic lip. The bigger the lip, the deeper it dives.'
    },
    tips: {
      bg: ['Навивай-спирай-навивай: при спиране плаващият воблер изплува като ранен.', 'Подбирай цвета според водата – естествен при бистра, ярък при мътна.'],
      en: ['Wind-stop-wind: on the pause a floating wobbler rises like it’s injured.', 'Natural colours for clear water, bright ones for murky water.']
    }
  },
  {
    id: 'lure_soft', cat: 'lures',
    name: { bg: 'Силиконова примамка', en: 'Soft plastic' },
    spec: { bg: 'Туистер / виброопашка на джиг глава', en: 'Twister / paddle tail on a jig head' },
    desc: {
      bg: 'Мека примамка, която опашката кара да вибрира. Води се по дъното на подскоци – любима на бялата риба.',
      en: 'A soft lure whose tail vibrates. Bounced along the bottom – a zander favourite.'
    },
    tips: {
      bg: ['Броиш до падане на дъното – така знаеш дълбочината.', 'Две завъртания на макарата, пауза, пак.'],
      en: ['Count it down to the bottom – that tells you the depth.', 'Two turns of the handle, pause, repeat.']
    }
  },
  // ---------- BAITS ----------
  {
    id: 'bait_worm', cat: 'baits',
    name: { bg: 'Червей', en: 'Worm' },
    spec: { bg: 'Торен / дъждовен червей', en: 'Brandling / earthworm' },
    desc: {
      bg: 'Универсалната стръв – на нея кълве почти всичко. Мирише и се движи, а това привлича рибата отдалеч.',
      en: 'The universal bait – almost everything bites on it. It smells and wriggles, drawing fish from afar.'
    },
    tips: {
      bg: ['Съхранявай ги на хладно във влажна пръст.', 'Не забождай целия червей – остави края да мърда.'],
      en: ['Keep them cool in damp soil.', 'Don’t thread the whole worm – leave an end free to wriggle.']
    }
  },
  {
    id: 'bait_maggot', cat: 'baits',
    name: { bg: 'Бели червеи', en: 'Maggots' },
    spec: { bg: 'Ларви · бели или оцветени', en: 'Larvae · white or coloured' },
    desc: {
      bg: 'Малки, подвижни и много апетитни за дребната риба. Закачат се за дебелия край, за да останат живи.',
      en: 'Small, lively and very tasty for small fish. Hook them through the blunt end so they stay alive.'
    },
    tips: {
      bg: ['Пази ги в хладилна чанта в затворена кутия.', '2–3 на кукичка №16 за червеноперка.'],
      en: ['Keep them in a closed box in a cool bag.', '2–3 on a #16 hook for rudd.']
    }
  },
  {
    id: 'bait_corn', cat: 'baits',
    name: { bg: 'Царевица', en: 'Sweetcorn' },
    spec: { bg: 'Консервирана или варена', en: 'Tinned or boiled' },
    desc: {
      bg: 'Жълта, сладка и евтина – шараните я обожават. Вижда се добре на дъното.',
      en: 'Yellow, sweet and cheap – carp adore it. It’s easy to spot on the bottom.'
    },
    tips: {
      bg: ['Сложи 2–3 зърна на косъм или директно на кукичка №8.', 'Изкуствената царевица не пада от кукичката.'],
      en: ['Put 2–3 grains on a hair rig or directly on a #8 hook.', 'Fake corn won’t fall off the hook.']
    }
  },
  {
    id: 'bait_boilie', cat: 'baits',
    name: { bg: 'Бойли', en: 'Boilies' },
    spec: { bg: 'Варени топчета 14–24 мм', en: 'Boiled balls 14–24 mm' },
    desc: {
      bg: 'Топчета от брашна, яйца и аромати, сварени да станат твърди. Дребните риби не могат да ги изядат – остават за едрия шаран.',
      en: 'Balls of flours, eggs and flavours, boiled hard. Small fish can’t eat them – they stay for the big carp.'
    },
    tips: {
      bg: ['Плаващото бойли (поп-ъп) стои над тинята – рибите го виждат по-лесно.', 'Захранвай с малко бойли около стръвта.'],
      en: ['A floating pop-up sits above the silt where it’s easy to see.', 'Scatter a few freebies around your hookbait.']
    }
  },
  {
    id: 'bait_bread', cat: 'baits',
    name: { bg: 'Хляб и тесто', en: 'Bread & paste' },
    spec: { bg: 'Средина, коричка или тесто', en: 'Flake, crust or paste' },
    desc: {
      bg: 'Бялата средина се стиска около кукичката, коричката плава. Тестото може да се ароматизира с мед или ванилия.',
      en: 'Bread flake is pinched round the hook, crust floats. Paste can be flavoured with honey or vanilla.'
    },
    tips: {
      bg: ['Плаваща коричка през лятото = шаран на повърхността!', 'Не хвърляй цели филии – замърсяват водата.'],
      en: ['Floating crust in summer = carp at the surface!', 'Don’t throw whole slices – they pollute the water.']
    }
  },
  {
    id: 'bait_pellet', cat: 'baits',
    name: { bg: 'Пелети', en: 'Pellets' },
    spec: { bg: '2–20 мм · рибно брашно и масла', en: '2–20 mm · fishmeal and oils' },
    desc: {
      bg: 'Пресована храна, която бавно се разтваря и пуска масла и аромат. Чудесна за захранване на шаран и платика.',
      en: 'Compressed feed that slowly breaks down and releases oils and scent. Great for feeding carp and bream.'
    },
    tips: {
      bg: ['Смесвай едри и дребни пелети – дребните задържат рибата.', 'В студена вода – по-малко пелети.'],
      en: ['Mix large and small pellets – the small ones hold fish in the swim.', 'In cold water – use fewer pellets.']
    }
  },
  {
    id: 'bait_groundbait', cat: 'baits',
    name: { bg: 'Захранка', en: 'Groundbait' },
    spec: { bg: 'Суха смес, която се навлажнява', en: 'Dry mix that you dampen' },
    desc: {
      bg: 'Смес от трохи, брашна и семена. Привлича рибата към твоето място и я задържа там.',
      en: 'A mix of crumbs, flours and seeds. It draws fish to your swim and keeps them there.'
    },
    tips: {
      bg: ['Навлажнявай постепенно и остави сместа 15 минути да „почине“.', 'Топката трябва да се стиска, но да се разпада при натиск.'],
      en: ['Add water gradually and let it rest 15 minutes.', 'A ball should hold together but break when squeezed.']
    }
  },
  // ---------- ACCESSORIES ----------
  {
    id: 'acc_net', cat: 'gear',
    name: { bg: 'Кеп', en: 'Landing net' },
    spec: { bg: 'Глава 60–100 см · дълга дръжка', en: '60–100 cm head · long handle' },
    desc: {
      bg: 'Без кеп голямата риба често се откача точно до брега. Подкарай рибата над потопения кеп – не я гони с него.',
      en: 'Without a net, big fish often escape right at the bank. Draw the fish over the sunken net – never chase it.'
    },
    tips: {
      bg: ['Потопи кепа предварително и чакай рибата да се умори.', 'Мека мрежа без възли пази люспите и перките.'],
      en: ['Sink the net early and wait for the fish to tire.', 'Soft knotless mesh protects scales and fins.']
    }
  },
  {
    id: 'acc_mat', cat: 'gear',
    name: { bg: 'Шарански дюшек', en: 'Unhooking mat' },
    spec: { bg: 'Мека подложка · задължителен на маратони', en: 'Padded mat · mandatory at marathons' },
    desc: {
      bg: 'Рибата никога не бива да лежи на тревата или камъните. Дюшекът я пази, докато вадиш кукичката и я снимаш.',
      en: 'A fish should never lie on grass or stones. The mat protects it while you unhook and photograph it.'
    },
    tips: {
      bg: ['Намокри дюшека, преди да сложиш рибата.', 'Снимай на колене – ако рибата се изплъзне, пада от ниско.'],
      en: ['Wet the mat before laying the fish on it.', 'Take photos kneeling – if it slips, it doesn’t fall far.']
    }
  },
  {
    id: 'acc_alarm', cat: 'gear',
    name: { bg: 'Сигнализатор (бъз аларма)', en: 'Bite alarm' },
    spec: { bg: 'Електронен · звук и светлина', en: 'Electronic · sound and light' },
    desc: {
      bg: 'Влакното минава през колелце; когато рибата тегли, алармата пищи. Незаменим нощем и на дълги сесии.',
      en: 'The line runs over a little wheel; when a fish pulls, the alarm screams. Essential at night and on long sessions.'
    },
    tips: {
      bg: ['Вземи резервни батерии!', 'Добави „обтегач“ (суинър), за да виждаш и падане на влакното.'],
      en: ['Pack spare batteries!', 'Add a swinger/hanger to spot drop-back bites too.']
    }
  },
  {
    id: 'acc_rodpod', cat: 'gear',
    name: { bg: 'Род под', en: 'Rod pod' },
    spec: { bg: 'Стойка за 2–4 въдици', en: 'Stand for 2–4 rods' },
    desc: {
      bg: 'Държи въдиците стабилно и подредено, дори върху бетон или камъни, където не можеш да забиеш стойки.',
      en: 'Holds rods steady and neat, even on concrete or stones where you can’t push in bank sticks.'
    },
    tips: {
      bg: ['Насочи върховете към мястото на стръвта.', 'Подреди въдиците успоредно, за да не се оплитат.'],
      en: ['Point the rod tips towards your hookbaits.', 'Keep rods parallel so lines don’t tangle.']
    }
  },
  {
    id: 'acc_disgorger', cat: 'gear',
    name: { bg: 'Форцепс и вадикука', en: 'Forceps & disgorger' },
    spec: { bg: 'Инструменти за безопасно откачане', en: 'Tools for safe unhooking' },
    desc: {
      bg: 'С тях вадиш кукичката бързо и без да нараниш рибата (или пръстите си). Вадикуката е за дълбоко глътнати кукички.',
      en: 'They remove hooks fast without hurting the fish – or your fingers. The disgorger is for deeply swallowed hooks.'
    },
    tips: {
      bg: ['Дръж ги закачени на якето – винаги под ръка.', 'Намокри ръцете си, преди да пипнеш рибата – така пазиш слузта ѝ.'],
      en: ['Clip them to your jacket – always within reach.', 'Wet your hands before touching a fish to protect its slime coat.']
    }
  },
  {
    id: 'acc_scale', cat: 'gear',
    name: { bg: 'Кантар и торба', en: 'Scales & weigh sling' },
    spec: { bg: 'Дигитален кантар · мокра торба', en: 'Digital scales · wet sling' },
    desc: {
      bg: 'На състезание всяка риба се претегля пред съдия в мокра торба. Теглото на торбата се „нулира“ предварително.',
      en: 'At a competition every fish is weighed in front of a judge in a wet sling. The sling is zeroed first.'
    },
    tips: {
      bg: ['Претегляй бързо и над дюшека.', 'Връщай рибата във водата, държейки я, докато сама отплува.'],
      en: ['Weigh quickly and over the mat.', 'Return the fish by holding it in the water until it swims off.']
    }
  },
  {
    id: 'acc_headlamp', cat: 'gear',
    name: { bg: 'Челник', en: 'Head torch' },
    spec: { bg: 'С червена светлина', en: 'With a red-light mode' },
    desc: {
      bg: 'Ръцете ти остават свободни нощем. Червената светлина не плаши рибата и не заслепява съседите.',
      en: 'Keeps your hands free at night. Red light doesn’t spook fish or dazzle your neighbours.'
    },
    tips: {
      bg: ['Никога не свети директно във водата.', 'Резервни батерии в джоба.'],
      en: ['Never shine it straight into the water.', 'Spare batteries in your pocket.']
    }
  },
  {
    id: 'acc_bivvy', cat: 'gear',
    name: { bg: 'Бивак (палатка)', en: 'Bivvy' },
    spec: { bg: 'Шаранджийска палатка с козирка', en: 'Carp tent with a front canopy' },
    desc: {
      bg: 'Твоят дом на брега за дълги сесии. Здраво укрепен, той спасява и теб, и такъмите при буря.',
      en: 'Your home on the bank for long sessions. Pegged down well, it saves you and your gear in a storm.'
    },
    tips: {
      bg: ['Забий всички колчета под ъгъл 45° навън.', 'Входът – с гръб към вятъра.'],
      en: ['Drive all pegs in at 45°, angled outwards.', 'Face the door away from the wind.']
    }
  },
  {
    id: 'acc_spod', cat: 'gear',
    name: { bg: 'Спод ракета', en: 'Spod rocket' },
    spec: { bg: 'Контейнер за захранване на далечина', en: 'A container for feeding at range' },
    desc: {
      bg: 'Пълниш „ракетата“ с пелети и царевица, хвърляш я и тя се преобръща над точката – храната пада точно там, където е стръвта ти.',
      en: 'Fill the “rocket” with pellets and corn, cast it and it flips over the spot – the food lands right where your hookbait is.'
    },
    tips: {
      bg: ['Използвай клипса на шпулата, за да уцелваш едно и също разстояние.', 'Хвърляй в такт – рибата свиква със звука.'],
      en: ['Use the line clip so you hit the same distance each time.', 'Spod in a rhythm – fish get used to the sound.']
    }
  }
]

export function tackleById (id) {
  return TACKLE.find(i => i.id === id)
}
