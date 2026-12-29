import CoursePage from '../components/CoursePage'
import HarpStrings from '../components/HarpStrings'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const mihaelaImg = `${CLOUDINARY}/w_900/v1788891553/IMG_8314.jpg`

// A handful of strings; each card adds more
const strings = (count) => (
  <span className="flex h-3 w-full justify-between">
    {Array.from({ length: 24 }, (_, i) => (
      <span key={i} className={`w-0.5 rounded-full bg-current ${i % (24 / count) === 0 ? '' : 'opacity-20'}`} />
    ))}
  </span>
)

const skills = [
  { title: 'Постановка', mark: strings(3), text: 'Удобна стойка и правилно положение на ръцете още от първия урок.' },
  { title: 'Звукоизвличане', mark: strings(4), text: 'Учиш се да докосваш струната така, че тонът да звучи ясен и мек.' },
  { title: 'Координация', mark: strings(8), text: 'Двете ръце свирят заедно – всяка със своя партия.' },
  { title: 'Музикалност', mark: strings(12), text: 'Слух, ритъм и изразителност, които превръщат тоновете в музика.' },
]

const teacher = {
  name: 'Михаела Сярова',
  img: mihaelaImg,
  alt: 'Михаела Сярова, преподавател по арфа',
  about: 'Михаела помага на децата да направят своите първи стъпки в света на арфата, като съчетава професионалната подготовка с индивидуален подход и внимание към всеки ученик.',
  facts: [
    ['Свири на арфа', 'От 7-годишна възраст'],
    ['Средно образование', 'НУМТИ „Добрин Петков“ – Пловдив'],
    ['Академия', 'АМТИИ „Проф. Асен Диамандиев“ – педагогика на обучението по музика'],
  ],
}

function HarpCourse() {
  return (
    <CoursePage
      name="Уроци по арфа"
      seoDescription="Индивидуални уроци по арфа в Пловдив при Михаела Сярова – първите стъпки в света на арфата. Запишете пробен урок в Major Music School."
      intro="Първите стъпки в света на арфата с Михаела Сярова – с индивидуален подход и внимание към всеки ученик."
      instrument={<HarpStrings />}
      skillsTitle="Какво развиват уроците"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default HarpCourse
