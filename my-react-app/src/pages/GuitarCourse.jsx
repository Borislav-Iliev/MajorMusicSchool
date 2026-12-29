import CoursePage from '../components/CoursePage'
import ChordDiagram from '../components/ChordDiagram'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const nikolayImg = `${CLOUDINARY}/w_900/v1788891552/IMG_8312.jpg`

// A string across four frets, with the finger one fret further on each card
const frets = (position) => (
  <span className="relative block h-3 w-full">
    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
    {[0, 25, 50, 75, 100].map((left) => (
      <span key={left} className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-current opacity-40" style={{ left: `${left}%` }} />
    ))}
    <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" style={{ left: `${position * 25 - 12.5}%` }} />
  </span>
)

const skills = [
  { title: 'Техника', mark: frets(1), text: 'Правилно държане и чиста работа на двете ръце, за да звучи ясно всеки тон.' },
  { title: 'Ритъм', mark: frets(2), text: 'Учиш се да свириш равномерно и да държиш темпото, сам или с други.' },
  { title: 'Музикален слух', mark: frets(3), text: 'Разпознаваш тонове и акорди и чуваш кога нещо не звучи, както трябва.' },
  { title: 'Творчество', mark: frets(4), text: 'Подреждаш акорди и идеи по свой начин и свириш песните, които харесваш.' },
]

const teacher = {
  name: 'Николай Бобчев',
  img: nikolayImg,
  alt: 'Николай Бобчев, преподавател по китара',
  about: 'Преподавател по китара, бас китара и саксофон в Major Music School. С богат опит в различни музикални жанрове и индивидуален подход, той помага на учениците да развият техника, музикалност и любов към инструмента.',
  facts: [
    ['Образование', 'АМТИИ „Проф. Асен Диамандиев“ – Пловдив, поп и джаз китара'],
    ['Жанрове', 'Поп, рок, джаз, класика'],
    ['На сцена', 'Музикант в групата „Керана и космонавтите“'],
  ],
}

function GuitarCourse() {
  return (
    <CoursePage
      name="Уроци по китара"
      seoDescription="Индивидуални уроци по китара в Пловдив при Николай Бобчев – техника, ритъм, музикален слух и творчество. Запишете пробен урок в Major Music School."
      intro="Индивидуални уроци по китара с Николай Бобчев, независимо дали започваш от нулата или вече имаш опит."
      instrument={<ChordDiagram />}
      skillsTitle="Какво развиват уроците"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default GuitarCourse
