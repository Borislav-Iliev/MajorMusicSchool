// Questions people (and AI assistants) ask about the school. Prices are read from prices.json.
import prices from './prices.json' with { type: 'json' }

const price = (id) => {
  const p = prices.find((x) => x.id === id)
  return `${p.monthlyPrice ?? p.lessonPrice} €`
}
const lessonPrices = () =>
  `Единичен индивидуален урок е ${price('individual-single')}, пакет от 4 урока е ${price('individual-4-lessons')} на месец, а пакет от 8 урока – ${price('individual-8-lessons')} на месец.`

const trial = 'Да. Първият урок е безплатен, за да се запознаете с инструмента, преподавателя и начина на работа.'
const where = 'Major Music School се намира на ул. Захари Стоянов №69 в Пловдив.'
const booking = 'Обадете се на 0893 641 786 или 0893 632 193, или пишете през формата на страница „Контакти“. Отговаряме в рамките на 24 часа.'

export const generalFaq = [
  { q: 'Какво е Major Music School?', a: 'Major Music School е музикално училище в Пловдив, основано от Людмил Харизанов и Зара Илиева. Предлага индивидуални и групови уроци по музика за деца и възрастни и има звукозаписно студио. Намира се на ул. Захари Стоянов №69.' },
  { q: 'Какви уроци предлага Major Music School?', a: 'Индивидуални уроци по пиано, китара, цигулка, пеене, саксофон, народно пеене, арфа и тромпет, както и групови занимания: вокална група, солфеж и музикална теория и програма за деца „Бъдещ музикант“. Школата има и звукозаписно студио.' },
  { q: 'Колко струват уроците по музика?', a: `${lessonPrices()} Груповите занимания са по ${price('group-vocal')} на месец.` },
  { q: 'Има ли безплатен пробен урок?', a: trial },
  { q: 'За каква възраст са уроците?', a: 'За деца и възрастни. Програмата „Бъдещ музикант“ е за деца от 4 до 12 години.' },
  { q: 'Нужен ли е предишен опит?', a: 'Не. Уроците са за всички нива – от първите стъпки до напреднали, с индивидуална програма според целите ви.' },
  { q: 'Къде се намира школата?', a: where },
  { q: 'Как да запиша урок?', a: booking },
]

/** `name` is the course title, such as „Уроци по пиано“ */
export function courseFaq(name, teacher) {
  const subject = name.slice('Уроци '.length)
  return [
    { q: `Колко струват уроците ${subject} в Пловдив?`, a: lessonPrices() },
    { q: `Кой преподава уроците ${subject}?`, a: `Уроците ${subject} в Major Music School се водят от ${teacher}.` },
    { q: 'Има ли безплатен пробен урок?', a: trial },
    { q: 'Къде се провеждат уроците?', a: where },
    { q: 'Как да запиша урок?', a: booking },
  ]
}
