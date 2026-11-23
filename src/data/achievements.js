// Profile achievements (persist across games)
const L = (bg, en) => ({ bg, en })

export const ACHIEVEMENTS = {
  new_face: { icon: 'face', color: '#2a9d8f', name: L('Ново лице', 'New Face'), text: L('Направи си аватар.', 'Make your own avatar.') },
  first_fish: { icon: 'set_meal', color: '#2f7fbf', name: L('Първата риба', 'First Fish'), text: L('Извади първата си риба.', 'Land your first fish.') },
  big_fish: { icon: 'scale', color: '#2e8b57', name: L('Над 10 кг', 'Over 10 kg'), text: L('Извади риба над 10 килограма.', 'Land a fish over 10 kilograms.') },
  bare_hands: { icon: 'back_hand', color: '#c9875a', name: L('С голи ръце', 'Bare Hands'), text: L('Извади едра риба без кеп.', 'Land a big fish without a net.') },
  catfish: { icon: 'waves', color: '#5b5a4c', name: L('Мустакатият гигант', 'The Whiskered Giant'), text: L('Победи сом.', 'Beat a wels catfish.') },
  king: { icon: 'workspace_premium', color: '#e9b44c', name: L('Царят', 'The King'), text: L('Хвани Царя на Тиха вода.', 'Catch the King of Quiet Water.') },
  legend: { icon: 'auto_awesome', color: '#c98f2a', name: L('Легенда', 'Legend'), text: L('Пусни Царя, без да го претеглиш.', 'Release the King without weighing him.') },
  reunion: { icon: 'link', color: '#7a9a6a', name: L('Двете кукички', 'Two Hooks'), text: L('Открий тайната на месинговите кукички.', 'Uncover the secret of the brass hooks.') },
  detective: { icon: 'search', color: '#d1495b', name: L('Детектив', 'Detective'), text: L('Разобличи отбор „Голиат“.', 'Expose team “Goliath”.') },
  friend: { icon: 'favorite', color: '#e85d75', name: L('Неочаквано приятелство', 'Unexpected Friendship'), text: L('Спечели доверието на Ники.', 'Earn Niki’s trust.') },
  finisher: { icon: 'timer', color: '#f29e4c', name: L('Маратонец', 'Marathoner'), text: L('Издържи всичките 100 часа.', 'Last all 100 hours.') },
  champion: { icon: 'emoji_events', color: '#8a96a3', name: L('Шампион', 'Champion'), text: L('Спечели Сребърния шаран.', 'Win the Silver Carp.') },
  collector: { icon: 'style', color: '#8e5ad1', name: L('Колекционер', 'Collector'), text: L('Събери всички карти.', 'Collect every card.') }
}
export const ACHIEVEMENT_ORDER = Object.keys(ACHIEVEMENTS)

export const ENDING_ORDER = ['angler', 'podium', 'champion', 'legend']

// rank titles by number of achievements
export const RANKS = [
  { min: 0, name: L('Новак', 'Rookie') },
  { min: 2, name: L('Рибар', 'Angler') },
  { min: 5, name: L('Опитен рибар', 'Seasoned Angler') },
  { min: 8, name: L('Майстор на Тиха вода', 'Master of Quiet Water') },
  { min: 11, name: L('Жива легенда', 'Living Legend') }
]
