import CoursePage from '../components/CoursePage'
import FolkRhythm from '../components/FolkRhythm'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const veselinaImg = `${CLOUDINARY}/w_900/v1788891553/IMG_8315.jpg`

// A short row of cross-stitches; each card gets its own pattern
const stitch = (rows) => (
  <svg viewBox="0 0 160 12" className="h-3 w-full" preserveAspectRatio="xMinYMid meet" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    {Array.from({ length: 16 }, (_, i) => rows[i % rows.length] && <path key={i} d={`M${i * 10 + 2} ${rows[i % rows.length] === 2 ? 1 : 3}l6 6m0-6l-6 6`} />)}
  </svg>
)

const skills = [
  { title: 'Фолклор', mark: stitch([1]), text: 'Опознаваш народни песни от различни краища на България и характера на всяка от тях.' },
  { title: 'Вокална техника', mark: stitch([1, 1, 0]), text: 'Дишане, опора и звукоизвличане, които пазят гласа и му дават сила.' },
  { title: 'Слух', mark: stitch([2, 1]), text: 'Учиш се да чуваш мелодията, украшенията и неравноделния ритъм и да ги повтаряш точно.' },
  { title: 'Собствен почерк', mark: stitch([2, 1, 1, 0]), text: 'Постепенно намираш своя начин да разказваш песента.' },
]

const teacher = {
  name: 'Веселина Йозова',
  img: veselinaImg,
  alt: 'Веселина Йозова, преподавател по народно пеене',
  about: 'С любов към българския фолклор и индивидуален подход към всеки ученик, Веселина вдъхновява децата да развиват своя глас и да откриват красотата на народната музика.',
  facts: [
    ['Средно образование', 'СУ „Любен Каравелов“, народно пеене'],
    ['Бакалавър', 'АМТИИ „Проф. Асен Диамандиев“ – педагогика на обучението по музика с народно пеене'],
  ],
}

function FolkSingingCourse() {
  return (
    <CoursePage
      name="Уроци по народно пеене"
      seoDescription="Индивидуални уроци по народно пеене в Пловдив при Веселина Йозова – български фолклор, вокална техника и слух. Запишете пробен урок в Major Music School."
      intro="Индивидуални уроци по народно пеене с Веселина Йозова – богатството на българския фолклор, стъпка по стъпка."
      instrument={<FolkRhythm />}
      skillsTitle="Какво развиват уроците"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default FolkSingingCourse
