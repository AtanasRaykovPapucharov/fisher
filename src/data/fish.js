// Fish species: fight stats + guide content + art parameters (see src/art/fishArt.js)
// strength  – how hard the fish pulls (compared to 2d6 + your Skill)
// stamina   – how many "wins" (×2) you need to tire it out
// weight    – [min, max] in kg
// counts    – does it count in the carp marathon?

export const FISH = {
  rudd: {
    strength: 5, stamina: 3, weight: [0.1, 0.4], counts: false,
    name: { bg: 'Червеноперка', en: 'Rudd' },
    latin: 'Scardinius erythrophthalmus',
    art: { len: 1, depth: 0.42, top: '#5d7d4a', mid: '#d9c06a', belly: '#f6efcf', fin: '#d8432f', pattern: 'scales', eye: '#e0a420' },
    desc: {
      bg: 'Златисто-сребриста рибка с яркочервени перки. Държи се на пасажи близо до повърхността и тръстиката.',
      en: 'A golden-silver little fish with bright red fins. It swims in shoals near the surface and the reeds.'
    },
    bait: { bg: 'Бели червеи, хляб, тесто', en: 'Maggots, bread, paste' },
    when: { bg: 'Топли сутрини и следобеди, плитка вода', en: 'Warm mornings and afternoons, shallow water' }
  },
  perch: {
    strength: 6, stamina: 4, weight: [0.15, 0.7], counts: false,
    name: { bg: 'Костур', en: 'Perch' },
    latin: 'Perca fluviatilis',
    art: { len: 1, depth: 0.4, top: '#3f5f2f', mid: '#9db35a', belly: '#f1ecc8', fin: '#e2582d', pattern: 'stripes', spiky: true, eye: '#f2b40c' },
    desc: {
      bg: 'Хищник с тъмни вертикални ивици и бодлива гръбна перка. Ловува на ята – където хванеш един, има и други.',
      en: 'A striped predator with a spiky dorsal fin. Perch hunt in packs – where you catch one, there are more.'
    },
    bait: { bg: 'Червей, малки блесни, силикон', en: 'Worms, small spinners, soft plastics' },
    when: { bg: 'Цяла година, особено на разсъмване', en: 'All year round, especially at dawn' }
  },
  crucian: {
    strength: 6, stamina: 5, weight: [0.2, 0.9], counts: false,
    name: { bg: 'Каракуда', en: 'Crucian carp' },
    latin: 'Carassius carassius',
    art: { len: 0.9, depth: 0.55, top: '#6b5a2a', mid: '#c8a24a', belly: '#f0e0a8', fin: '#8a6a30', pattern: 'scales', eye: '#d8b040' },
    desc: {
      bg: 'Високотела, златисто-бронзова и изключително издръжлива. Кълве деликатно – плувката само леко трепва.',
      en: 'Deep-bodied, golden-bronze and incredibly hardy. Its bite is delicate – the float only trembles.'
    },
    bait: { bg: 'Бели червеи, царевица, тесто', en: 'Maggots, corn, paste' },
    when: { bg: 'Лятото, топла и обрасла вода', en: 'Summer, warm weedy water' }
  },
  bream: {
    strength: 7, stamina: 6, weight: [0.8, 3.2], counts: false,
    name: { bg: 'Платика', en: 'Bream' },
    latin: 'Abramis brama',
    art: { len: 1, depth: 0.62, top: '#4b4f45', mid: '#a6957a', belly: '#e4dccb', fin: '#5a5248', pattern: 'scales', eye: '#c9b98a' },
    desc: {
      bg: 'Плоска, високотела риба, която се движи на големи пасажи. Една платика рядко идва сама.',
      en: 'A flat, deep-bodied fish that travels in big shoals. A bream rarely comes alone.'
    },
    bait: { bg: 'Червей, бели червеи, захранка с хранилка', en: 'Worms, maggots, groundbait in a feeder' },
    when: { bg: 'Вечер и нощем, по-дълбока вода', en: 'Evenings and nights, deeper water' }
  },
  carp: {
    strength: 10, stamina: 8, weight: [3, 12], counts: true,
    name: { bg: 'Шаран', en: 'Common carp' },
    latin: 'Cyprinus carpio',
    art: { len: 1.05, depth: 0.46, top: '#4a3a1c', mid: '#b4873a', belly: '#f1d98c', fin: '#7a5428', pattern: 'scales', barbels: true, eye: '#c59a3b' },
    desc: {
      bg: 'Царят на сладките води – силен, умен и предпазлив. Първият му напън е като влак: макарата пищи, а сърцето ти бие в ушите.',
      en: 'The king of freshwater – strong, clever and wary. Its first run feels like a train: the reel screams and your heart pounds in your ears.'
    },
    bait: { bg: 'Царевица, бойли, пелети, тесто', en: 'Corn, boilies, pellets, paste' },
    when: { bg: 'От късна пролет до есен, по зазоряване и нощем', en: 'Late spring to autumn, dawn and night' }
  },
  mirror: {
    strength: 11, stamina: 9, weight: [5, 16], counts: true,
    name: { bg: 'Огледален шаран', en: 'Mirror carp' },
    latin: 'Cyprinus carpio (var.)',
    art: { len: 1.05, depth: 0.5, top: '#3d331c', mid: '#a7863f', belly: '#efd892', fin: '#6f4e24', pattern: 'mirror', barbels: true, eye: '#c59a3b' },
    desc: {
      bg: 'Шаран с малко на брой, но големи и неправилни люспи като огледалца. Всяка риба е уникална – рибарите ги разпознават по „подписа“ на люспите.',
      en: 'A carp with few but large, irregular scales like little mirrors. Every fish is unique – anglers recognise each one by its scale “signature”.'
    },
    bait: { bg: 'Бойли, пелети, тигрови орехи', en: 'Boilies, pellets, tiger nuts' },
    when: { bg: 'Топлите месеци, нощем', en: 'Warm months, at night' }
  },
  grass: {
    strength: 11, stamina: 10, weight: [4, 14], counts: true,
    name: { bg: 'Бял амур', en: 'Grass carp' },
    latin: 'Ctenopharyngodon idella',
    art: { len: 1.25, depth: 0.34, top: '#465a3a', mid: '#9aa97a', belly: '#eef0d8', fin: '#55603e', pattern: 'scales', eye: '#d0c080' },
    desc: {
      bg: 'Издължена тревопасна риба, която обича да „пасе“ водни растения. Прави бесни бягания и скокове.',
      en: 'A long herbivore that “grazes” on water plants. Known for wild runs and leaps.'
    },
    bait: { bg: 'Царевица, тръстикови филизи, пелети', en: 'Corn, reed shoots, pellets' },
    when: { bg: 'Горещи летни дни, плитчини', en: 'Hot summer days, shallows' }
  },
  pike: {
    strength: 10, stamina: 6, weight: [1.5, 8], counts: false,
    name: { bg: 'Щука', en: 'Pike' },
    latin: 'Esox lucius',
    art: { len: 1.45, depth: 0.26, top: '#2f4a2a', mid: '#7f9a4e', belly: '#ecebcf', fin: '#7c6a2c', pattern: 'spots', pike: true, eye: '#e8c040' },
    desc: {
      bg: 'Засадният хищник на язовира. Остри зъби – винаги използвай метален повод и форцепс.',
      en: 'The ambush predator of the reservoir. Sharp teeth – always use a wire trace and forceps.'
    },
    bait: { bg: 'Воблери, клатушки, жива рибка', en: 'Crankbaits, spoons, livebait' },
    when: { bg: 'Есен и зима, край тръстиката', en: 'Autumn and winter, along the reeds' }
  },
  zander: {
    strength: 8, stamina: 6, weight: [1, 5], counts: false,
    name: { bg: 'Бяла риба', en: 'Zander' },
    latin: 'Sander lucioperca',
    art: { len: 1.3, depth: 0.28, top: '#4a5560', mid: '#a7b2b4', belly: '#eef0ee', fin: '#7d8a8c', pattern: 'stripes', spiky: true, eye: '#f4f0d0' },
    desc: {
      bg: 'Нощен хищник с огромни, стъкловидни очи. Обича дълбоки и твърди дъна.',
      en: 'A night predator with big glassy eyes. It loves deep, hard bottoms.'
    },
    bait: { bg: 'Силикон на джиг глава, рибка', en: 'Soft plastic on a jig head, small fish' },
    when: { bg: 'Здрач и нощ', en: 'Dusk and night' }
  },
  catfish: {
    strength: 13, stamina: 13, weight: [10, 38], counts: false,
    name: { bg: 'Сом', en: 'Wels catfish' },
    latin: 'Silurus glanis',
    art: { len: 1.6, depth: 0.3, top: '#2b2d28', mid: '#5b5a4c', belly: '#c9c4ae', fin: '#3a3a30', pattern: 'mottled', catfish: true, eye: '#b0a060' },
    desc: {
      bg: 'Гигантът на дълбоките вирове с дълги мустаци. Боят с него е маратон сам по себе си.',
      en: 'The whiskered giant of the deep pools. Fighting one is a marathon in itself.'
    },
    bait: { bg: 'Октопод, пиявици, голям червей, пелети за сом', en: 'Squid, leeches, big worms, halibut pellets' },
    when: { bg: 'Горещи нощи, преди буря', en: 'Hot nights, before a storm' }
  },
  king: {
    strength: 15, stamina: 16, weight: [31.4, 31.4], counts: true, legendary: true,
    name: { bg: 'Царят на Тиха вода', en: 'The King of Quiet Water' },
    latin: 'Cyprinus carpio “Rex”',
    art: { len: 1.15, depth: 0.55, top: '#2c2410', mid: '#9a7630', belly: '#f3dc8e', fin: '#5b3d18', pattern: 'mirror', barbels: true, crown: true, eye: '#e7b640' },
    desc: {
      bg: 'Легендарен огледален шаран, за когото се говори от 30 години. На гърба му има белег като корона.',
      en: 'A legendary mirror carp people have whispered about for 30 years. He carries a crown-shaped scar on his back.'
    },
    bait: { bg: 'Тайна… и много търпение', en: 'A secret… and lots of patience' },
    when: { bg: 'Когато той реши', en: 'When he decides' }
  }
}

// Competition catch tables per peg: [fishId, weight]
export const PEG_TABLES = {
  willow: [['carp', 35], ['mirror', 40], ['grass', 10], ['bream', 10], ['catfish', 5]],
  channel: [['carp', 40], ['mirror', 25], ['grass', 10], ['bream', 10], ['catfish', 15]],
  bay: [['carp', 45], ['mirror', 15], ['grass', 25], ['bream', 15]]
}

export const PEGS = {
  willow: {
    name: { bg: 'Сектор 7 – Старата върба', en: 'Peg 7 – The Old Willow' },
    desc: { bg: 'Сенчест вир под надвисналите клони. Огледалните шарани обичат това място.', en: 'A shady pool under hanging branches. Mirror carp love it.' },
    weightMod: 1.1, fightMod: 0
  },
  channel: {
    name: { bg: 'Сектор 3 – Старото корито', en: 'Peg 3 – The Old Channel' },
    desc: { bg: 'Дълбоко русло на потопената река. По-едри риби, но и по-силни.', en: 'The deep bed of the drowned river. Bigger fish – and stronger ones.' },
    weightMod: 1.2, fightMod: -1
  },
  bay: {
    name: { bg: 'Сектор 12 – Слънчевият залив', en: 'Peg 12 – Sunny Bay' },
    desc: { bg: 'Плитък и топъл залив. Много кълвания, но по-дребни риби.', en: 'A shallow, warm bay. Lots of bites, but smaller fish.' },
    weightMod: 0.85, fightMod: 1
  }
}

export const GUIDE_ORDER = ['rudd', 'perch', 'crucian', 'bream', 'carp', 'mirror', 'grass', 'pike', 'zander', 'catfish', 'king']
