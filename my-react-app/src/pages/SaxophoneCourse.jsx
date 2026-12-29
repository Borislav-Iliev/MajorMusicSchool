import CoursePage from '../components/CoursePage'
import SaxFingering from '../components/SaxFingering'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const nikolayImg = `${CLOUDINARY}/w_900/v1788891552/IMG_8312.jpg`

const mark = (children) => (
  <svg viewBox="0 0 160 12" preserveAspectRatio="none" className="h-3 w-full" fill="none" stroke="currentColor" strokeWidth="2">
    {children}
  </svg>
)

const skills = [
  // a crescendo "hairpin", as written for the breath in sheet music
  { title: 'Дишане', mark: mark(<path d="M160 1 L1 6 L160 11" vectorEffect="non-scaling-stroke" />), text: 'Дълбок и равен дъх от диафрагмата, за да звучи тонът стабилно до края на фразата.' },
  { title: 'Техника', mark: <span className="flex w-full justify-between">{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="size-2.5 rounded-full bg-current" />)}</span>, text: 'Правилна постановка на устата и пръстите, чиста артикулация и свободни преходи.' },
  { title: 'Интонация', mark: mark(<><path d="M0 6 H160" vectorEffect="non-scaling-stroke" /><path d="M80 0 V12" strokeWidth="4" /></>), text: 'Саксофонът не настройва нотите вместо теб. Учиш се да чуваш тона и да го държиш точен.' },
  { title: 'Ритъм', mark: mark(<path d="M2 0V12 M42 3V9 M82 0V12 M122 3V9 M158 0V12" vectorEffect="non-scaling-stroke" />), text: 'Усет за време и пулс – основата, върху която идва свободното изпълнение.' },
]

const teacher = {
  name: 'Николай Бобчев',
  img: nikolayImg,
  alt: 'Николай Бобчев, преподавател по саксофон',
  about: 'Преподавател по китара, бас китара и саксофон в Major Music School. С богат опит в различни музикални жанрове и индивидуален подход, той помага на учениците да развият техника, музикалност и любов към инструмента.',
  facts: [
    ['Инструменти', 'Саксофон, китара, бас китара и контрабас'],
    ['Образование', 'АМТИИ „Проф. Асен Диамандиев“ – Пловдив'],
    ['На сцена', 'Музикант в групата „Керана и космонавтите“'],
  ],
}

function SaxophoneCourse() {
  return (
    <CoursePage
      name="Уроци по саксофон"
      seoDescription="Индивидуални уроци по саксофон в Пловдив при Николай Бобчев – дишане, техника, интонация и ритъм. Запишете пробен урок в Major Music School."
      intro="Индивидуални уроци по саксофон с Николай Бобчев – от първите ноти към свободното изпълнение."
      instrument={<SaxFingering />}
      skillsTitle="Какво развиват уроците"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default SaxophoneCourse
