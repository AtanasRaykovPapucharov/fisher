// Angler tips ("Vito's advice"). art: key from src/art/tipArt.js
export const TIP_GROUPS = [
  { id: 'basics', name: { bg: 'Основи', en: 'Basics' }, icon: 'school' },
  { id: 'skills', name: { bg: 'Умения', en: 'Skills' }, icon: 'construction' },
  { id: 'nature', name: { bg: 'Природа и време', en: 'Nature & weather' }, icon: 'park' },
  { id: 'care', name: { bg: 'Безопасност и етика', en: 'Safety & ethics' }, icon: 'health_and_safety' }
]

export const TIPS = {
  depth: {
    group: 'basics', art: 'depth',
    title: { bg: 'Измери дълбочината', en: 'Plumb the depth' },
    text: {
      bg: 'Закачи тежест (сонда) на кукичката и я пусни. Ако плувката потъне – водата е по-дълбока от настройката; ако легне – по-плитка. Мести плувката, докато върхът ѝ стърчи точно над водата. Така стръвта ти лежи на дъното, там, където се хранят рибите.',
      en: 'Clip a plummet onto the hook and drop it in. If the float sinks – the water is deeper than your setting; if it lies flat – shallower. Move the float until its tip just shows. Now your bait sits right on the bottom where the fish feed.'
    }
  },
  drag: {
    group: 'basics', art: 'drag',
    title: { bg: 'Фрикционът – твоята спирачка', en: 'The drag – your safety brake' },
    text: {
      bg: 'Фрикционът позволява на макарата да отпуска влакно, когато рибата тегли по-силно, отколкото влакното издържа. Нагласи го така, че с ръка да изтегляш влакно с усилие. По време на боя не го пипай рязко – по-добре отпусни леко въдицата.',
      en: 'The drag lets the reel give line when a fish pulls harder than the line can take. Set it so you can pull line off by hand with some effort. Don’t crank it hard mid-fight – lower the rod a little instead.'
    }
  },
  bite: {
    group: 'basics', art: 'bite',
    title: { bg: 'Разчитане на кълването', en: 'Reading the bite' },
    text: {
      bg: 'Плувката трепва – рибата души. Потъва рязко или тръгва встрани – засичай! При фидер върхът потрепва и после рязко се огъва. При шаран алармата запищява продължително – това е „бягане“, само вдигни въдицата.',
      en: 'The float trembles – the fish is sniffing. It sinks fast or slides away – strike! On a feeder the tip twitches, then pulls round. With carp the alarm screams non-stop – that’s a run, just lift the rod.'
    }
  },
  tangle: {
    group: 'basics', art: 'tangle',
    title: { bg: 'Как да избегнеш „брада“', en: 'Avoiding tangles' },
    text: {
      bg: 'Преди хвърляне провери дали влакното не е увито около върха. В края на полета леко спри влакното с показалеца – това го изпъва. След хвърляне затвори бугела с ръка, а не с манивелата.',
      en: 'Before casting, check the line isn’t wrapped around the tip. At the end of the cast, feather the line with your finger – it straightens everything out. Close the bail arm by hand, not by turning the handle.'
    }
  },
  knots: {
    group: 'skills', art: 'knot',
    title: { bg: 'Два възела, които трябва да знаеш', en: 'Two knots you must know' },
    text: {
      bg: 'Паломар: прекарай двойно влакно през ухото, направи прост възел, прехвърли примката през кукичката, навлажни и стегни. Подобрен клинч: прекарай влакното през ухото, завий 5–7 пъти около себе си, мушни края през първата примка и после през голямата. Винаги навлажнявай преди стягане!',
      en: 'Palomar: pass a loop of doubled line through the eye, tie an overhand knot, pass the loop over the hook, wet and pull tight. Improved clinch: thread the eye, twist 5–7 times, tuck the end through the first loop and then the big loop. Always wet before tightening!'
    }
  },
  landing: {
    group: 'skills', art: 'landing',
    title: { bg: 'Как да извадиш голяма риба', en: 'Landing a big fish' },
    text: {
      bg: 'Не бързай. Дръж въдицата огъната и влакното опънато. Когато рибата легне настрани на повърхността – тя е уморена. Подкарай я над потопения кеп и едва тогава вдигни кепа. Никога не вдигай голяма риба за влакното!',
      en: 'Don’t rush. Keep the rod bent and the line tight. When the fish rolls on its side at the surface it’s tired. Draw it over the sunken net and only then lift. Never lift a big fish by the line!'
    }
  },
  feeding: {
    group: 'skills', art: 'feeding',
    title: { bg: 'Захранвай умно', en: 'Feed smart' },
    text: {
      bg: 'Малко и често е по-добре от много наведнъж. Целта е рибата да остане на твоето място, но да е гладна за стръвта ти. Използвай клипса на шпулата, за да хвърляш винаги на една и съща точка.',
      en: 'Little and often beats a lot at once. You want fish to stay in your swim, but stay hungry for your hookbait. Use the line clip so every cast lands on the same spot.'
    }
  },
  reading: {
    group: 'nature', art: 'reading',
    title: { bg: 'Как да „четеш“ водата', en: 'How to read the water' },
    text: {
      bg: 'Търси граници: край тръстика, под надвиснали клони, около потопени дървета, там, където плитчината пропада в дълбокото. Мехурчета и мътни петна издават хранещи се шарани. Вятърът носи храна към отсрещния бряг – рибата често го следва.',
      en: 'Look for edges: reed lines, overhanging branches, sunken trees, the drop from shallow to deep. Bubbles and cloudy patches give away feeding carp. Wind pushes food to the far bank – and fish often follow it.'
    }
  },
  weather: {
    group: 'nature', art: 'weather',
    title: { bg: 'Времето и рибата', en: 'Weather and fish' },
    text: {
      bg: 'Топъл югозападен вятър и облачно небе често носят кълване. След рязко застудяване рибата се успокоява. Летните жеги изкарват шарана на повърхността, а зората и здрачът са най-активните часове.',
      en: 'A warm south-westerly and cloudy skies often bring bites. After a sudden cold snap fish go quiet. Summer heat draws carp to the surface, while dawn and dusk are the most active hours.'
    }
  },
  night: {
    group: 'nature', art: 'night',
    title: { bg: 'Нощен риболов', en: 'Night fishing' },
    text: {
      bg: 'Подреди всичко още по светло – всяко нещо на своето място. Ползвай червена светлина и не свети във водата. Никога не ходи нощем на риба без възрастен и винаги кажи на някого къде си.',
      en: 'Set everything up in daylight – a place for everything. Use red light and never shine it into the water. Never night-fish without an adult and always tell someone where you are.'
    }
  },
  safety: {
    group: 'care', art: 'safety',
    title: { bg: 'Безопасност преди всичко', en: 'Safety first' },
    text: {
      bg: 'Въдицата провежда ток – никога не лови под или близо до електропроводи! В лодка – само със спасителна жилетка. Слънчеви очила пазят очите от кукички. Буря с гръмотевици? Прибери въдиците и се скрий веднага.',
      en: 'Rods conduct electricity – never fish under or near power lines! In a boat – always a life jacket. Sunglasses protect your eyes from flying hooks. Thunderstorm? Pack the rods away and take shelter at once.'
    }
  },
  release: {
    group: 'care', art: 'release',
    title: { bg: 'Хвани и пусни', en: 'Catch and release' },
    text: {
      bg: 'Намокри ръцете си, дръж рибата над дюшека и ниско до земята. Вади кукичката с форцепс. Пусни рибата, като я държиш във водата с муцуна срещу течението, докато сама отплува. Голямата риба, пусната днес, ще бъде още по-голяма догодина.',
      en: 'Wet your hands, hold the fish over the mat, low to the ground. Unhook with forceps. Release it by holding it in the water, head into the current, until it swims off. A big fish released today will be bigger next year.'
    }
  },
  ethics: {
    group: 'care', art: 'ethics',
    title: { bg: 'Кодексът на рибаря', en: 'The angler’s code' },
    text: {
      bg: 'Прибирай всеки боклук – и чуждия. Старото влакно убива птици: нарежи го и го изхвърли у дома. Спазвай правилата и забранителните периоди. Провери дали ти трябва билет за любителски риболов (в България – ИАРА).',
      en: 'Take all litter home – even other people’s. Old line kills birds: cut it up and bin it at home. Follow the rules and closed seasons. Check whether you need a fishing licence where you live.'
    }
  },
  competition: {
    group: 'skills', art: 'competition',
    title: { bg: 'Как се печели маратон', en: 'How marathons are won' },
    text: {
      bg: 'Маратонът не се печели в първия час, а в последния. Пази силите си, спи на смени със съотборника, яж топла храна. Записвай кога и на какво кълве – моделът ще се повтори.',
      en: 'A marathon isn’t won in the first hour, but in the last. Save your strength, sleep in shifts with your partner, eat warm food. Note when and on what fish bite – the pattern will repeat.'
    }
  }
}

export const TIP_ORDER = Object.keys(TIPS)
