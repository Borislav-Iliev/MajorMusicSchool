import CoursePage from '../components/CoursePage'
import PianoPlayer from '../components/PianoPlayer'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const yoanImg = `${CLOUDINARY}/w_900/v1788891553/IMG_8313.jpg`

// Eight small keys, with the ones being played filled in
const keys = (down) => (
  <span className="flex h-3 w-full gap-0.5">
    {Array.from({ length: 8 }, (_, i) => (
      <span key={i} className={`flex-1 rounded-b-xs border border-current ${down.includes(i) ? 'bg-current' : ''}`} />
    ))}
  </span>
)

const skills = [
  { title: 'Техника', mark: keys([0]), text: 'Свободна ръка и точни пръсти: стойка, гами и упражнения, които правят свиренето леко.' },
  { title: 'Нотна грамотност', mark: keys([0, 2]), text: 'Учиш се да четеш ноти и постепенно да разучаваш нови пиеси самостоятелно.' },
  { title: 'Две ръце', mark: keys([0, 4, 6]), text: 'Едната ръка води мелодията, другата я подкрепя. Учиш ги да работят заедно.' },
  { title: 'Музикалност', mark: keys([0, 2, 4, 7]), text: 'Динамика, фразиране и изразителност, за да звучи пиесата по твоя начин.' },
]

const teacher = {
  name: 'Йоан Хубенов',
  img: yoanImg,
  alt: 'Йоан Хубенов, преподавател по пиано',
  about: 'Йоан преподава пиано в Major Music School, като съчетава сериозната си музикална подготовка с индивидуален подход към всеки ученик.',
  facts: [
    ['Средно образование', 'НУМТИ „Добрин Петков“ – Пловдив, с отличие'],
    ['Магистратури', 'НМА „Проф. Панчо Владигеров“ – София: хорово дирижиране; хармония и пиано'],
    ['Преподава още', 'Хармония в НМУ „Любомир Пипков“ – София'],
  ],
}

function PianoCourse() {
  return (
    <CoursePage
      name="Уроци по пиано"
      seoDescription="Индивидуални уроци по пиано в Пловдив при Йоан Хубенов – за всички нива, от първите стъпки до напреднали. Запишете пробен урок в Major Music School."
      intro="Индивидуални уроци по пиано с Йоан Хубенов за всички нива – от първите стъпки до напреднали."
      instrument={<PianoPlayer />}
      skillsTitle="Какво развиват уроците"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default PianoCourse
