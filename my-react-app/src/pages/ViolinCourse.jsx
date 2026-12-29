import CoursePage from '../components/CoursePage'
import PlayableStrings from '../components/PlayableStrings'
import { STRINGS } from '../data/violinStrings'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const zaraImg = `${CLOUDINARY}/w_900/v1788891553/IMG_8319.jpg`

// The skill's own string, at its real relative thickness
const string = (i) => (
  <>
    <span className="size-3 shrink-0 rounded-full bg-current" />
    <span className="grow bg-current" style={{ height: `${STRINGS[i].width}px` }} />
    <span className="size-3 shrink-0 rounded-full bg-current" />
  </>
)

// Each skill belongs to one string – thicker string, longer-grown skill.
const skills = [
  { title: 'Слух', mark: string(0), text: 'Цигулката няма клавиши и прагчета: всяка нота се намира със слух. Затова слухът се изостря още от първите уроци.' },
  { title: 'Концентрация', mark: string(1), text: 'Докато свириш, следиш едновременно нотите, лъка и положението на ръката.' },
  { title: 'Координация', mark: string(2), text: 'Лявата ръка намира нотите, дясната води лъка. Две ръце с различни задачи, които работят като едно.' },
  { title: 'Дисциплина', mark: string(3), text: 'Редовното упражняване на малки стъпки изгражда стабилна основа за дългосрочно развитие.' },
]

const teacher = {
  name: 'Зара Илиева',
  img: zaraImg,
  alt: 'Зара Илиева с цигулка',
  about: 'Основател на Major Music School и носител на множество отличия от национални и международни конкурси. Работи с деца повече от три години и съчетава професионална подготовка с индивидуален подход към всеки ученик.',
  facts: [
    ['Средно образование', 'НУМТИ „Добрин Петков“'],
    ['Бакалавър', 'АМТИИ „Проф. Асен Диамандиев“'],
    ['Магистратура', 'Изпълнителско изкуство – цигулка и методика на обучението'],
  ],
}

// Fingerboard: narrow at the nut, wider towards the bridge, behind the strings only
const instrument = (
  <div className="relative mx-auto w-full max-w-90">
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 aspect-320/440 bg-linear-to-r from-[#120002] via-[#2b0a0c] to-[#120002] [clip-path:polygon(12%_0,88%_0,96%_100%,4%_100%)]"
    />
    <div className="relative">
      <PlayableStrings />
    </div>
  </div>
)

function ViolinCourse() {
  return (
    <CoursePage
      name="Уроци по цигулка"
      seoDescription="Индивидуални уроци по цигулка в Пловдив при Зара Илиева – слух, лък, техника и увереност. Запишете пробен урок в Major Music School."
      intro="Индивидуални уроци с Зара Илиева. Първо се учиш да слушаш, после да свириш, и така изграждаш стабилна основа за дълги години с инструмента."
      instrument={instrument}
      skillsTitle="Какво развива цигулката"
      skills={skills}
      teacher={teacher}
    />
  )
}

export default ViolinCourse
