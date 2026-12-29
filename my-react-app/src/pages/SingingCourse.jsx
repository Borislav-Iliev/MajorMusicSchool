import CoursePage from '../components/CoursePage'
import VocalWarmup from '../components/VocalWarmup'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const ludmilImg = `${CLOUDINARY}/w_900/v1788891551/IMG_8311.jpg`

// A sound wave across the top of each card
const wave = (cycles) => (
  <svg viewBox="0 0 160 12" preserveAspectRatio="none" className="h-3 w-full">
    <path
      d={Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${i * 2} ${(6 + 5 * Math.sin((2 * Math.PI * cycles * i) / 80)).toFixed(1)}`).join(' ')}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
)

const skills = [
  { title: 'Дишане', mark: wave(2), text: 'Правилното дишане е опората на гласа. С него фразите стават по-дълги и по-спокойни.' },
  { title: 'Интонация', mark: wave(3), text: 'Учиш се да чуваш тона и да го изпяваш точно, стъпка по стъпка.' },
  { title: 'Вокална техника', mark: wave(5), text: 'Упражнения за звукоизвличане, дикция и обхват, съобразени с твоя глас.' },
  { title: 'Контрол върху гласа', mark: wave(8), text: 'Управляваш силата и цвета на гласа си и пееш с повече увереност.' },
]

const teacher = {
  name: 'Людмил Харизанов',
  img: ludmilImg,
  alt: 'Людмил Харизанов, преподавател по пеене',
  about: 'Преподавател по поп и джаз пеене, тонрежисьор и основател на Major Music School. Вече повече от пет години работи с деца и възрастни, съчетавайки съвременни методи на обучение, индивидуален подход и богат практически опит.',
  facts: [
    ['Специалност', 'Поп и джаз пеене'],
    ['Образование', 'НУМТИ „Добрин Петков“ и АМТИИ „Проф. Асен Диамандиев“'],
    ['Допълнително', 'Sound Ninja Academy – Music Production, Mixing & Mastering'],
  ],
}

function SingingCourse() {
  return (
    <CoursePage
      name="Уроци по пеене"
      seoDescription="Индивидуални уроци по поп и джаз пеене в Пловдив при Людмил Харизанов – дишане, интонация и вокална техника. Запишете пробен урок в Major Music School."
      intro="Индивидуални уроци по поп и джаз пеене с Людмил Харизанов – според твоето ниво, глас и цели."
      instrument={<VocalWarmup />}
      skillsTitle="Какво развиват уроците"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default SingingCourse
