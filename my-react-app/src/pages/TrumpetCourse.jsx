import CoursePage from '../components/CoursePage'
import TrumpetValves from '../components/TrumpetValves'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const shukryuImg = `${CLOUDINARY}/w_900/v1788891553/IMG_8316.jpg`

// The three valves of a trumpet; the filled ones are "pressed"
const valves = (down) => (
  <span className="flex h-3 items-center gap-2">
    {[1, 2, 3].map((n) => <span key={n} className={`size-3 rounded-full border-2 border-current ${down.includes(n) ? 'bg-current' : ''}`} />)}
  </span>
)

const skills = [
  { title: 'Първи звуци', mark: valves([]), text: 'Поставяш устните на мундщука и постепенно извличаш чист и уверен тон.' },
  { title: 'Дишане', mark: valves([1]), text: 'Дълбок и равен дъх – той е основата на силата и на дългите фрази.' },
  { title: 'Техника', mark: valves([1, 2]), text: 'Клапани, артикулация и диапазон, които развиваш стъпка по стъпка.' },
  { title: 'Свободно изпълнение', mark: valves([1, 2, 3]), text: 'Свириш любими мелодии и откриваш джаза и неговата импровизация.' },
]

const teacher = {
  name: 'Шукрю Ахмедов',
  img: shukryuImg,
  alt: 'Шукрю Ахмедов, преподавател по тромпет',
  about: 'Преподава на деца и възрастни, като съчетава професионалната си подготовка с богат сценичен опит. Свири в различни оркестри и бендове, а сред най-големите му музикални интереси е джазът и джаз тромпетът.',
  facts: [
    ['Средно образование', 'Музикалното училище в Бургас – тромпет'],
    ['Академия', 'АМТИИ „Проф. Асен Диамандиев“ – Изпълнителско изкуство с тромпет'],
    ['Интереси', 'Джаз и джаз тромпет'],
  ],
}

function TrumpetCourse() {
  return (
    <CoursePage
      name="Уроци по тромпет"
      seoDescription="Индивидуални уроци по тромпет в Пловдив при Шукрю Ахмедов – за деца и възрастни. Запишете пробен урок в Major Music School."
      intro="Уроци по тромпет с Шукрю Ахмедов за деца и възрастни – от първите звуци до свободното изпълнение."
      instrument={<TrumpetValves />}
      skillsTitle="Какво развиват уроците"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default TrumpetCourse
