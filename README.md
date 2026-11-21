# 🎣 Рибаря – Царят на Тиха вода / The Angler – King of Quiet Water

Интерактивна книга-игра за риболов на **Quasar 2 (Vue 3, Vite)** с **vue-i18n (БГ / EN)**.
Тийнейджър получава въдица за рождения си ден, отива за риба със съседа чичо Вито и попада в 30-годишна мистерия, която завършва със **100-часов маратон** на язовир Тиха вода.

## Какво има вътре

| | |
|---|---|
| 📖 **44 параграфа**, 5 глави | разклонена история с няколко финала (Легенда, Шампион, Подиум, Истински рибар) |
| 🎲 **Тестове** | 2 зара ≤ Сръчност / Търпение / Късмет |
| 🐟 **Борба с рибата** | „Навивай!“ или „Отпусни“ – опън на влакното, сили на рибата, енергия, кеп |
| 🃏 **17 колекционерски карти** | бонуси, улики, доказателства; колекцията остава между игрите |
| 🗂 **12 карти на събития** | буря, чапла, баница от леля Роза… с предмети, които пазят |
| 🛒 **Магазин** | 8 предмета с реални ефекти (дюшек, кеп, аларми, бивак…) |
| 🧰 **Наръчник: такъми** | 43 илюстровани артикула в 9 категории + съвети |
| 🐠 **Атлас на рибите** | 11 вида (вкл. тайната легендарна риба) |
| 💡 **Съветите на Вито** | 14 истински съвета: възли, захранване, безопасност, етика |

Всички илюстрации са **векторни (SVG), генерирани от код** – без външни изображения:
`src/art/sceneArt.js` (сцени), `tackleArt.js` (такъми), `fishArt.js` (параметрични риби), `cardArt.js` (карти).

## Старт

```bash
npm install
npm run dev          # http://localhost:9000
npm run build        # -> dist/spa
npm run check:story  # валидира графа на историята (линкове, карти, предмети, достижимост)
```

Изисква Node 22.12+ (виж `engines`).

## Деплой (Vercel)

`vercel.json` е готов: build команда `npm run build`, изход `dist/spa`, SPA rewrites (историята ползва чисти URL-и като `/rules`, `/play`).

## Структура

```
src/
  art/          SVG генератори (сцени, такъми, риби, карти)
  boot/         i18n (БГ/EN + Quasar lang pack), self-hosted шрифтове (Nunito, Lora – с кирилица)
  components/   FishFight, StatTest, EventDraw, PegDraw, ShopPanel, GameCard, CardReveal, EndingPanel…
  data/         story.js, cards.js, events.js, items.js, fish.js, tackle.js, tips.js, rules.js, endings.js
  i18n/         UI текстове bg / en
  pages/        Home, Rules, NewGame, Play, Tackle, Fish, Tips, Cards, Sheet (Дневник)
  stores/       game.js – Pinia: състояние, ефекти, условия, тестове, улов, маратон (autosave в localStorage)
scripts/check-story.mjs
```

### Как се добавя параграф

```js
// src/data/story.js
45: {
  chapter: 5,
  title: L('Заглавие', 'Title'),
  art: { time: 'dusk', parts: ['willow', 'hero', 'vito'] },
  text: [P('Текст…', 'Text…'), P('Само ако имаш картата', 'Only with the card', { card: 'bottleMap' })],
  onEnter: [{ luck: 1 }, { card: 'palomar' }],
  tip: 'knots',
  tackle: ['hook_single'],
  steps: [{ type: 'fight', fish: 'peg' }],           // test | fight | event | peg | shop
  choices: [
    { to: '46', label: L('Напред', 'Onward') },
    { to: '47', label: L('Тайна пътека', 'Secret path'), if: { card: 'bottleMap' } },
    { label: L('Рискувай (Късмет)', 'Risk it (Luck)'), test: { stat: 'luck', success: '46', fail: '47' } }
  ]
}
```

После пусни `npm run check:story`.

## UX / дизайн

- Mobile-first: долна навигация, sticky лента с качества, големи бутони (≥ 52 px), safe-area insets.
- Desktop: горна навигация, по-широки решетки, hero с пейзаж.
- Достъпност: фокус стилове, `aria` атрибути, `prefers-reduced-motion`.
- Автоматично запазване; смяната на езика е мигновена и запомнена.
