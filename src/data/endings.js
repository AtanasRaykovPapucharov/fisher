// Final standings + ending texts
const L = (bg, en) => ({ bg, en })

export const RIVALS = [
  { id: 'goliath', name: L('Голиат', 'Goliath'), kg: 64.8 },
  { id: 'plovdiv', name: L('Шаранджиите от Пловдив', 'Plovdiv Carp Crew'), kg: 46.3 },
  { id: 'owls', name: L('Нощните сови', 'The Night Owls'), kg: 33.5 },
  { id: 'danube', name: L('Дунавски вълни', 'Danube Waves'), kg: 26.9 },
  { id: 'pesho', name: L('Бай Пешо и синът', 'Old Pesho & Son'), kg: 19.7 },
  { id: 'green', name: L('Зелената плувка', 'The Green Float'), kg: 12.6 }
]

export const TIERS = {
  legend: {
    title: L('Легендата на Тиха вода', 'Legend of Quiet Water'),
    icon: 'auto_awesome',
    text: L('Не претегли Царя. Не вдигна купа с него. Но докато той изчезваше в дълбокото, целият бряг стоеше в тишина – и всички разбраха, че са видели нещо, за което ще разказват на внуците си. Вито и Боби те прегърнаха едновременно. На дюшека остана една-единствена златна люспа.',
      'You didn’t weigh the King. You didn’t lift a trophy with him. But as he vanished into the deep, the whole bank stood in silence – and everyone knew they had seen something they’d tell their grandchildren about. Vito and Bobby hugged you at the same time. A single golden scale was left on the mat.')
  },
  champion: {
    title: L('Шампион!', 'Champion!'),
    icon: 'emoji_events',
    text: L('Главният съдия чете името ти два пъти, защото не може да повярва: най-младият шампион в историята на Тиха вода! Вито те вдига на раменете си, а Боби снима с треперещи ръце. Сребърният шаран блести в ръцете ти.',
      'The chief judge reads your name twice because he can’t believe it: the youngest champion in Quiet Water’s history! Vito lifts you onto his shoulders while Bobby takes photos with shaking hands. The Silver Carp gleams in your hands.')
  },
  podium: {
    title: L('На подиума', 'On the podium'),
    icon: 'military_tech',
    text: L('Медал на врата, слънце в очите и двама старци, които ръкопляскат най-силно на брега. Не си първи – но си там, сред най-добрите. Догодина…',
      'A medal round your neck, sun in your eyes and two old men clapping louder than anyone on the bank. You’re not first – but you’re up there among the best. Next year…')
  },
  angler: {
    title: L('Истински рибар', 'A true angler'),
    icon: 'phishing',
    text: L('Класирането не е това, на което се надяваше. Но издържа 100 часа, научи повече, отколкото за цяла година, и видя как двама приятели си прощават. Вито ти подава ръка: „Догодина пак сме отбор, нали?“',
      'The standings aren’t what you hoped for. But you lasted 100 hours, learned more than in a whole year and watched two friends forgive each other. Vito holds out his hand: “Same team next year, right?”')
  }
}

export const EPILOGUE = [
  { if: { flag: 'reunited' }, text: L('Седмица по-късно изпращате Боби на летището. Преди да тръгне, той ти подава старата си въдица: „Тя хвана Царя веднъж в сънищата ми. Сега е твой ред.“ Вито плаче без срам.', 'A week later you see Bobby off at the airport. Before he leaves he hands you his old rod: “It caught the King once, in my dreams. Now it’s your turn.” Vito cries without shame.') },
  { if: { flag: 'goliathDQ' }, text: L('Във вестника излиза статия: „Тридесет години по-късно – истината за маратона от ’94“. Имената на Вито и Боби са върнати в таблицата на шампионите.', 'The newspaper runs a story: “Thirty years later – the truth about the ’94 marathon”. Vito’s and Bobby’s names are restored to the champions’ board.') },
  { if: { card: 'vitoHook' }, text: L('У Вито, над камината, сега висят две месингови кукички – „Б.К.“ и „В.П.“. Едната е пътувала с теб, другата – тридесет години в устата на Царя.', 'At Vito’s, above the fireplace, two brass hooks now hang side by side – “B.K.” and “V.P.”. One travelled with you; the other spent thirty years in the King’s mouth.') },
  { if: { flag: 'nikiBrave' }, text: L('Ники идва на брега още на следващата събота – без червена шапка. „Догодина сме отбор“, казва. „Ако ти стиска да ловиш с момиче, което замята по-добре от теб.“', 'Niki turns up at the bank the very next Saturday – without the red cap. “Next year we’re a team,” she says. “If you dare fish with a girl who casts better than you.”') },
  { if: { all: [{ flag: 'nikiFriend' }, { notFlag: 'nikiBrave' }] }, text: L('Ники ти пише всяка вечер: снимки на костури, схеми на възли, въпроси за Царя. Изглежда, си намерил приятелка там, където най-малко си очаквал.', 'Niki texts you every evening: photos of perch, knot diagrams, questions about the King. It seems you found a friend where you least expected one.') },
  { if: { flag: 'kingWeighed' }, text: L('Снимката ти с Царя обикаля всички рибарски форуми. Под нея някой пише: „Пуснат жив и здрав. Респект, хлапе.“', 'Your photo with the King goes round every fishing forum. Underneath, someone writes: “Released alive and well. Respect, kid.”') },
  { if: { flag: 'kingLost' }, text: L('Понякога нощем сънуваш пеенето на влакното. Знаеш, че Царят още е там. И че ще се върнеш.', 'Sometimes at night you dream of the line singing. You know the King is still out there. And that you’ll be back.') },
  { if: null, text: L('А въдицата от рождения ден? Стои до вратата ти, винаги готова. Защото след като веднъж си почувствал онзи първи напън, никога вече не си същият.', 'And the birthday rod? It stands by your door, always ready. Because once you’ve felt that first run, you’re never the same again.') }
]
