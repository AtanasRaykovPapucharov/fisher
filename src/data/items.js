// Game inventory items (bought in the shop or received in the story)
// bonus keys same as cards (see cards.js), plus:
//   net: true      – landing big fish without a Luck test
//   mat: true      – meets marathon rules
//   protect: [...] – event ids it protects you from
//   consumable: { energy: n } – can be used once from the Journal
// tackle: id in the encyclopedia for "learn more"

export const ITEMS = {
  floatKit: {
    tackle: 'float_waggler', icon: 'water_drop',
    name: { bg: 'Комплект с плувка', en: 'Float kit' },
    text: { bg: 'Вагглер, сачми, кукички №14 и кутия бели червеи.', en: 'Waggler, split shot, #14 hooks and a box of maggots.' },
    bonus: { test: { patience: 1 } },
    bonusText: { bg: '+1 на Търпение', en: '+1 Patience tests' }
  },
  feederKit: {
    tackle: 'sinker_method', icon: 'set_meal',
    name: { bg: 'Фидер комплект', en: 'Feeder kit' },
    text: { bg: 'Метод хранилка, захранка и царевица.', en: 'Method feeder, groundbait and sweetcorn.' },
    bonus: { fight: 1 },
    bonusText: { bg: '+1 в боя', en: '+1 in fights' }
  },
  spinKit: {
    tackle: 'lure_wobbler', icon: 'auto_awesome',
    name: { bg: 'Спининг комплект', en: 'Lure kit' },
    text: { bg: 'Малък воблер, две блесни и плетено влакно.', en: 'A small crankbait, two spinners and braided line.' },
    bonus: { test: { skill: 1 } },
    bonusText: { bg: '+1 на Сръчност', en: '+1 Skill tests' }
  },
  mat: {
    tackle: 'acc_mat', icon: 'bed', price: 6,
    name: { bg: 'Шарански дюшек', en: 'Unhooking mat' },
    text: { bg: 'Задължителен по правилата на маратона.', en: 'Mandatory under marathon rules.' },
    bonus: { mat: true },
    bonusText: { bg: 'Изисква се на маратона', en: 'Required at the marathon' }
  },
  net: {
    tackle: 'acc_net', icon: 'sports_tennis', price: 5,
    name: { bg: 'Голям кеп', en: 'Big landing net' },
    text: { bg: 'Без него едрата риба се вади с тест за Късмет.', en: 'Without it, big fish need a Luck test to land.' },
    bonus: { net: true },
    bonusText: { bg: 'Сигурно изваждане на едра риба', en: 'Safe landing of big fish' }
  },
  alarm: {
    tackle: 'acc_alarm', icon: 'notifications_active', price: 7,
    name: { bg: 'Бъз аларми', en: 'Bite alarms' },
    text: { bg: 'Пищят при всяко кълване – денем и нощем.', en: 'They scream at every take – day and night.' },
    bonus: { compFight: 1 },
    bonusText: { bg: '+1 бой на маратона', en: '+1 fight in the marathon' }
  },
  line35: {
    tackle: 'line_mono', icon: 'gesture', price: 4,
    name: { bg: 'Здраво влакно 0,35', en: 'Strong 0.35 line' },
    text: { bg: 'Понася яки напъни.', en: 'Takes heavy runs.' },
    bonus: { tension: 1, protect: ['snag'] },
    bonusText: { bg: '+1 издръжливост, пази от „Закачка“', en: '+1 tension, protects from “Snag”' }
  },
  boilies: {
    tackle: 'bait_boilie', icon: 'circle', price: 4,
    name: { bg: 'Торба бойли', en: 'Bag of boilies' },
    text: { bg: 'Ягода и рибно брашно. Дребосъкът не ги закача.', en: 'Strawberry & fishmeal. Small fish leave them alone.' },
    bonus: { compWeight: 0.1 },
    bonusText: { bg: '+10% тегло на маратона', en: '+10% weight in the marathon' }
  },
  headlamp: {
    tackle: 'acc_headlamp', icon: 'flashlight_on', price: 3,
    name: { bg: 'Челник', en: 'Head torch' },
    text: { bg: 'С червена светлина.', en: 'With red-light mode.' },
    bonus: { protect: ['darkness', 'mosquito'] },
    bonusText: { bg: 'Пази от „Безлунна нощ“', en: 'Protects from “Moonless night”' }
  },
  bivvy: {
    tackle: 'acc_bivvy', icon: 'holiday_village', price: 8,
    name: { bg: 'Бивак', en: 'Bivvy' },
    text: { bg: 'Палатка, която издържа буря.', en: 'A tent that survives a storm.' },
    bonus: { protect: ['storm'] },
    bonusText: { bg: 'Пази от „Буря“', en: 'Protects from “Storm”' }
  },
  snack: {
    tackle: null, icon: 'cookie', price: 2,
    name: { bg: 'Енергийни барове', en: 'Energy bars' },
    text: { bg: 'Изяж ги, когато силите ти свършват (+4 Енергия).', en: 'Eat them when you run low (+4 Energy).' },
    bonus: { consumable: { energy: 4 } },
    bonusText: { bg: 'Еднократно: +4 Енергия', en: 'One use: +4 Energy' }
  },
  nikiLure: {
    tackle: 'lure_spinner', icon: 'auto_awesome',
    name: { bg: 'Блесната на Ники', en: 'Niki’s Spinner' },
    text: { bg: 'Сребърна, номер три. „Костурите я обожават.“', en: 'Silver, size three. “Perch love it.”' },
    bonus: { test: { skill: 1 } },
    bonusText: { bg: '+1 на Сръчност', en: '+1 Skill tests' }
  },
  vitoMat: {
    tackle: 'acc_mat', icon: 'bed',
    name: { bg: 'Старият дюшек на Вито', en: 'Vito’s old mat' },
    text: { bg: 'Закърпен с тиксо, но става.', en: 'Patched with tape, but it’ll do.' },
    bonus: { mat: true },
    bonusText: { bg: 'Изисква се на маратона', en: 'Required at the marathon' }
  }
}

export const SHOP = ['mat', 'net', 'alarm', 'line35', 'boilies', 'headlamp', 'bivvy', 'snack']
