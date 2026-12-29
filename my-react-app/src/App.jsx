import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { FaTimes } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { FaGuitar, FaMicrophone, FaMusic, FaArrowLeft, FaArrowRight, FaPhoneAlt } from 'react-icons/fa'
import { GiViolin, GiGrandPiano, GiSaxophone, GiHarp, GiTrumpet } from 'react-icons/gi'
import Seo from './components/Seo'
import Faq from './components/Faq'
import { generalFaq } from './data/faq'
import MobileMenu from './components/MobileMenu'
import Footer from './components/Footer'
import './App.css'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto'
const zaraImg = `${CLOUDINARY}/w_800/v1788891553/IMG_8319.jpg`
const card1Img = `${CLOUDINARY}/w_800/v1788891551/IMG_8311.jpg`
const card3Img = `${CLOUDINARY}/w_800/v1788891553/IMG_8315.jpg`
const card4Img = `${CLOUDINARY}/w_800/v1788891552/IMG_8312.jpg`
const card5Img = `${CLOUDINARY}/w_800/v1788891553/IMG_8313.jpg`
const card6Img = `${CLOUDINARY}/w_800/v1788891553/IMG_8314.jpg`
const card7Img = `${CLOUDINARY}/w_800/v1788891553/IMG_8316.jpg`
const event1Img = `${CLOUDINARY}/w_800/v1788891550/Event1.png`
const event2Img = `${CLOUDINARY}/w_800/v1788891550/Event2.png`
const event3Img = `${CLOUDINARY}/w_800/v1788891551/Event3.png`
const phylosophyImg = `${CLOUDINARY}/w_1000/v1788891550/IMG_3172.jpg`
const foundersHeroImg = `${CLOUDINARY}/w_1600/v1788891554/MEET_THE_FOUNDERS.jpg`
const heroSectionImg = `${CLOUDINARY}/w_1000/v1788892537/%D0%A3%D0%A0%D0%9E%D0%A6%D0%98.jpg`

const PHONE = '+359893632193'

const links = [
  { label: 'За нас', href: '/about-us' },
  { label: 'Цени', href: '/prices' },
  { label: 'Събития', href: '/events' },
  { label: 'Екип', href: '/team' },
  { label: 'Контакти', href: '/contacts' },
]

const lessons = [
  { title: 'Пиано', href: '/courses/piano', desc: 'За всички нива — от първите стъпки до напреднали, които развиват техниката и музикалните си умения.', icon: <GiGrandPiano /> },
  { title: 'Китара', href: '/courses/guitar', desc: 'Техника, ритъм, музикален слух и творчество, независимо дали започваш от нулата или вече имаш опит.', icon: <FaGuitar /> },
  { title: 'Цигулка', href: '/courses/violin', desc: 'Развива слух, концентрация, координация и дисциплина и изгражда основа за дългосрочно развитие.', icon: <GiViolin /> },
  { title: 'Пеене', href: '/courses/singing', desc: 'Дишане, интонация, вокална техника и контрол върху гласа — според твоето ниво, глас и цели.', icon: <FaMicrophone /> },
  { title: 'Саксофон', href: '/courses/saxophone', desc: 'Правилно дишане, техника, интонация и ритъм — от първите ноти към свободното изпълнение.', icon: <GiSaxophone /> },
  { title: 'Народно пеене', href: '/courses/folklor-singing', desc: 'Богатството на българския фолклор, вокална техника, слух и собствен почерк.', icon: <FaMusic /> },
  { title: 'Арфа', href: '/courses/harp', desc: 'Първите стъпки в света на арфата, с индивидуален подход и внимание към всеки ученик.', icon: <GiHarp /> },
  { title: 'Тромпет', href: '/courses/trumpet', desc: 'За деца и възрастни — от първите звуци до свободно изпълнение, с обич към джаза.', icon: <GiTrumpet /> },
]

const btnPrimary =
  'inline-flex items-center justify-center gap-3 rounded-full bg-[#ffdfc0] px-7 py-3.5 text-[15px] font-medium text-[#3f0008] no-underline ' +
  'transition-colors duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]'
const btnGhost =
  'inline-flex items-center justify-center gap-3 rounded-full border border-[#ffdfc0]/50 px-7 py-3.5 text-[15px] font-medium text-[#ffdfc0] no-underline ' +
  'transition-colors duration-300 hover:bg-[#ffdfc0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]'
const navLink =
  'relative pb-[3px] text-[15px] text-[#ffdfc0] no-underline ' +
  'after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-px after:bg-[#ffdfc0] ' +
  'after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0'

const btnBase =
  't-press inline-flex items-center justify-center gap-3 rounded-full border border-[#3f0008] px-7 py-3.5 text-[15px] font-medium no-underline ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f0008]'
const btnDark = `${btnBase} bg-[#3f0008] text-[#ffdfc0] hover:bg-[#5a0d18]`
const btnOutline = `${btnBase} text-[#3f0008] hover:bg-[#3f0008] hover:text-[#ffdfc0]`
const headingBase = 'm-0 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.15] text-balance'
const heading = `${headingBase} text-[#3f0008]`
const headingLight = `${headingBase} text-[#fff5e9]`
const lift =
  'rounded-2xl no-underline shadow-lg shadow-[#3f0008]/8 transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ' +
  'hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#3f0008]/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f0008]'

const teamMembers = [
  {
    frontImg: card1Img, title: 'Людмил Харизанов', meta: 'Учител по пеене',
    bio: [
      'Людмил Харизанов е преподавател по поп и джаз пеене, тонрежисьор и основател на Major Music School. Вече повече от пет години работи с деца и възрастни, като съчетава съвременни методи на обучение, индивидуален подход и богат практически опит.',
      'Завършва Национално училище за музикално и танцово изкуство „Добрин Петков" със специалност поп и джаз пеене, а след това придобива бакалавърска степен в Академия за музикално, танцово и изобразително изкуство „Проф. Асен Диамандиев" със специалност поп и джаз пеене и методика на преподаване на пеенето.',
      'Допълнително развива уменията си в сферата на музикалната продукция, като завършва Sound Ninja Academy, където изучава Music Production, Mixing & Mastering. Освен преподавател, Людмил е композитор, аранжор и текстописец, а през 2023 г. е участник в Гласът на България в отбора на Мария Илиева.',
    ]
  },
  {
    frontImg: zaraImg, title: 'Зара Илиева', meta: 'Учител по цигулка',
    bio: [
      'Зара Илиева е преподавател по цигулка и основател на Major Music School. Носител е на множество отличия от национални и международни конкурси и вече повече от три години работи с деца, като съчетава професионална подготовка, индивидуален подход и отдаденост към всеки свой ученик.',
      'Завършва Национално училище за музикално и танцово изкуство „Добрин Петков" със специалност цигулка, а след това придобива бакалавърска степен в Академия за музикално, танцово и изобразително изкуство „Проф. Асен Диамандиев". В момента продължава образованието си в магистърска програма по изпълнителско изкуство – цигулка и методика на обучението.',
    ]
  },
  {
    frontImg: card4Img, title: 'Николай Бобчев', meta: 'Учител по китара, бас и саксофон',
    bio: [
      'Николай Бобчев е професионален музикант с богат сценичен опит и преподавател в Major Music School. Завършил е Академията за музикално, танцово и изобразително изкуство „Проф. Асен Диамандиев“ – Пловдив, със специалност поп и джаз китара. Владее няколко инструмента, сред които китара, бас китара, саксофон и контрабас, което му позволява да предава на учениците си цялостен поглед върху музиката и ансамбловото музициране.',
      'Освен като преподавател, Николай развива активна концертна дейност като музикант в една от най-успешните български групи – „Керана и космонавтите“, с която участва в концерти, фестивали и телевизионни продукции в цялата страна. Паралелно с това работи и по свои авторски музикални проекти.'
    ]
  },
  {
    frontImg: card5Img, title: 'Йоан Хубенов', meta: 'Учител по пиано',
    bio: [
      'Йоан Хубенов завършва НУМТИ „Добрин Петков“ – Пловдив с отличие, а след това продължава образованието си в НМА „Проф. Панчо Владигеров“ – София, където завършва двойна магистратура – хорово дирижиране и хармония и пиано.',
      'На 23 години вече преподава в НУМТИ „Добрин Петков“ – Пловдив и е преподавател по хармония в НМУ „Любомир Пипков“ – София.',
      'В Major Music School Йоан преподава пиано, като съчетава сериозната си музикална подготовка с индивидуален подход към всеки ученик.'
    ]
  },
  {
    frontImg: card3Img, title: 'Веселина Йозова', meta: 'Учител по народно пеене',
    bio: [
      'Веселина Йозова е преподавател по народно пеене в Major Music School. С любов към българския фолклор и индивидуален подход към всеки ученик, тя вдъхновява децата да развиват своя глас и да откриват красотата на народната музика.',
      'Завършва Средно училище „Любен Каравелов" със специалност народно пеене, а след това придобива бакалавърска степен в Академия за музикално, танцово и изобразително изкуство „Проф. Асен Диамандиев" със специалност педагогика на обучението по музика с народно пеене и методика на преподаването.',
      'В своите уроци Веселина съчетава правилното вокално развитие с богатството на българския фолклор, като насърчава учениците да изграждат увереност, музикален слух и любов към народната музика.',
    ]
  },
  {
    frontImg: card6Img, title: 'Михаела Сярова', meta: 'Учител по арфа',
    bio: [
      'Михаела Сярова свири на арфа от 7-годишна възраст. Завършва НУМТИ „Добрин Петков“ – Пловдив, а след това продължава образованието си в АМТИИ „Проф. Асен Диамандиев“ със специалност "Педагогика на обучението по музика".',
      'От една година преподава на деца и им помага да направят своите първи стъпки в света на арфата, като съчетава професионалната подготовка с индивидуален подход и внимание към всеки ученик.'
    ]
  },
  {
    frontImg: card7Img, title: 'Шукрю Ахмедов', meta: 'Учител по тромпет',
    bio: [
      'Шукрю Ахмедов завършва Музикалното училище в Бургас със специалност тромпет, а след това продължава образованието си в АМТИИ „Проф. Асен Диамандиев“ – Пловдив, със специалност Изпълнителско изкуство с тромпет.',
      'Преподава на деца и възрастни, като съчетава професионалната си подготовка с богат сценичен опит. Свири в различни оркестри и бендове, а сред най-големите му музикални интереси е джазът и джаз тромпетът.'
    ]
  },
]

const events = [
  { date: '19 Септември 2026', title: '3D Пано с Релефна Техника', img: event1Img, id: 'panel' },
  { date: '25 Септември 2026', title: 'Изработване на Тефтери', img: event2Img, id: 'notebooks' },
  { date: '26 Септември 2026', title: 'Декупаж и Рисуване', img: event3Img, id: 'decoupage' },
]

/** Teachers in one swipeable row; a photo grows into a popup with the biography. */
function TeamRow() {
  const rowRef = useRef(null)
  const dialogRef = useRef(null)
  const cardRef = useRef(null) // the card the popup grew out of
  const [active, setActive] = useState(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const canMorph = () => document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onScroll = () => {
    const { scrollLeft, scrollWidth, clientWidth } = rowRef.current
    setEdge({ start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 })
  }
  const move = (direction) => rowRef.current.scrollBy({ left: direction * rowRef.current.clientWidth, behavior: 'smooth' })

  // The card and the popup share view-transition names, so the browser expands one into the other
  const nameCard = (card, on) => {
    card.style.viewTransitionName = on ? 'teacher-surface' : ''
    card.firstElementChild.style.viewTransitionName = on ? 'teacher-photo' : ''
  }
  const openTeacher = (member, card) => {
    const dialog = dialogRef.current
    if (dialog.open) return
    cardRef.current = card
    const show = () => {
      flushSync(() => setActive(member))
      dialog.showModal()
      dialog.scrollTop = 0
    }
    dialog.toggleAttribute('data-plain', !canMorph())
    if (!canMorph()) return show()
    nameCard(card, true)
    document.documentElement.setAttribute('data-teacher', 'open')
    document.startViewTransition(() => {
      nameCard(card, false)
      show()
    })
  }
  const closeTeacher = () => {
    const dialog = dialogRef.current
    const card = cardRef.current
    if (!dialog.open) return
    if (!canMorph()) return dialog.close()
    document.documentElement.setAttribute('data-teacher', 'close')
    const transition = document.startViewTransition(() => {
      dialog.close()
      nameCard(card, true)
    })
    transition.finished.finally(() => nameCard(card, false))
  }

  const arrow =
    't-press flex size-12 cursor-pointer items-center justify-center rounded-full border border-[#3f0008] bg-transparent text-[#3f0008] ' +
    'transition-colors duration-200 hover:bg-[#3f0008] hover:text-[#ffdfc0] disabled:pointer-events-none disabled:opacity-25'

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2 className={heading}>Нашият екип</h2>
        <p className="mt-5 mb-0 text-[17px] font-light leading-[1.7] text-[#3f0008]">Докосни снимка, за да прочетеш повече за преподавателя.</p>
      </div>

      <div className="mt-10 px-4 md:px-16">
        <div ref={rowRef} onScroll={onScroll} className="mx-auto flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto py-2 [scrollbar-width:none]">
          {teamMembers.map(({ frontImg, title, meta, bio }) => (
            <article key={title} className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
              <button
                type="button"
                onClick={(e) => openTeacher({ frontImg, title, meta, bio }, e.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`${title} – прочети повече`}
                className="block aspect-2/3 w-full cursor-pointer rounded-2xl border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3f0008]"
              >
                <img src={frontImg} alt={title} loading="lazy" className="h-full w-full rounded-2xl object-cover" />
              </button>
              <h3 className="m-0 mt-5 font-display text-xl font-medium text-[#3f0008]">{title}</h3>
              <p className="mt-1 mb-0 text-[15px] text-[#7a1020]">{meta}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button type="button" className={arrow} disabled={edge.start} onClick={() => move(-1)} aria-label="Предишни преподаватели">
            <FaArrowLeft aria-hidden="true" />
          </button>
          <button type="button" className={arrow} disabled={edge.end} onClick={() => move(1)} aria-label="Следващи преподаватели">
            <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="teacher-name"
        onCancel={(e) => { e.preventDefault(); closeTeacher() }}
        // Catch Escape before the browser closes the popup itself and skips the animation
        onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); closeTeacher() } }}
        onClick={(e) => { if (e.target === e.currentTarget) closeTeacher() }}
        style={{ viewTransitionName: 'teacher-surface' }}
        className="teacher-dialog m-auto max-h-[90svh] w-[min(56rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border-none bg-[#3f0008] p-0 md:h-[min(38rem,90svh)] md:overflow-hidden"
      >
        {active && (
          <div className="md:grid md:h-full md:grid-cols-[0.8fr_1.2fr] md:grid-rows-[minmax(0,1fr)]">
            <button
              type="button"
              onClick={closeTeacher}
              aria-label="Затвори"
              style={{ viewTransitionName: 'teacher-close' }}
              className="t-press sticky top-3 z-10 float-right mr-3 -mb-12 flex size-12 cursor-pointer items-center justify-center rounded-full border-none bg-[#ffdfc0] text-[#3f0008] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:absolute md:right-3 md:m-0"
            >
              <FaTimes aria-hidden="true" />
            </button>
            <img
              src={active.frontImg}
              alt={active.title}
              style={{ viewTransitionName: 'teacher-photo' }}
              className="clear-both block h-[42svh] w-full object-cover object-[50%_20%] md:h-full md:min-h-0"
            />
            <div style={{ viewTransitionName: 'teacher-text' }} className="bg-[#3f0008] px-6 py-8 sm:px-10 md:min-h-0 md:overflow-y-auto md:py-12">
              <h3 id="teacher-name" className="m-0 pr-10 font-display text-3xl font-medium text-[#fff5e9]">{active.title}</h3>
              <p className="mt-2 mb-6 text-[15px] text-[#ffdfc0]/75">{active.meta}</p>
              {active.bio.map((para) => (
                <p key={para} className="mt-0 mb-4 text-[15px] font-light leading-[1.8] text-[#ffdfc0]">{para}</p>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

// The clicked poster travels to its place on the Events page while the rest of the page cross-fades
function openEvent(click, id, navigate) {
  // Leave new-tab clicks, older browsers and reduced motion to the plain link
  if (click.metaKey || click.ctrlKey || click.shiftKey || !document.startViewTransition) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  click.preventDefault()

  const poster = click.currentTarget.querySelector('img')
  poster.style.viewTransitionName = 'event-poster'
  document.documentElement.setAttribute('data-page', 'event')
  let arrived

  const transition = document.startViewTransition(async () => {
    navigate(`/events#${id}`)
    // Wait for the new page to be in place (timers, because frames are paused during the update)
    let target
    for (let tries = 0; tries < 100 && !(target = document.getElementById(id)); tries++) {
      await new Promise((resolve) => setTimeout(resolve, 10))
    }
    if (!target) return
    target.scrollIntoView({ behavior: 'instant' })
    arrived = target.querySelector('img')
    arrived.style.viewTransitionName = 'event-poster'
    await arrived.decode().catch(() => {})
  })

  transition.finished.finally(() => {
    document.documentElement.removeAttribute('data-page')
    if (arrived) arrived.style.viewTransitionName = ''
    poster.style.viewTransitionName = ''
  })
}

function App() {
  const navigate = useNavigate()

  return (
    <div className="overflow-x-hidden bg-[#fff5e9]">
      <Seo description="Уроци по музика за деца и възрастни в Пловдив – пиано, китара, цигулка, саксофон и пеене. Запишете пробен урок в Major Music School." />

      {/* Hero */}
      <section className="relative isolate flex min-h-svh flex-col bg-[#240005]">
        <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-16 md:py-6 short:py-3">
          <Link to="/" className="flex flex-col items-center leading-tight no-underline">
            <span className="font-display text-3xl font-bold tracking-[4px] text-[#ffdfc0]">MAJOR</span>
            <span className="font-display text-[12px] font-medium tracking-[3px] text-[#ffdfc0]/80">Music School</span>
          </Link>
          <div className="hidden items-center gap-9 lg:flex">
            {links.map(({ label, href }) => (
              <Link key={label} to={href} className={navLink}>{label}</Link>
            ))}
            <Link to="/contacts" className="rounded-full border border-[#ffdfc0]/50 px-5 py-2 text-[15px] text-[#ffdfc0] no-underline transition-colors duration-300 hover:bg-[#ffdfc0] hover:text-[#3f0008]">
              Пробен урок
            </Link>
          </div>
          <MobileMenu items={links} className="lg:hidden" />
        </nav>

        {/* Upright screens: the photo gets its own space above the text. Wide screens: it sits behind, on the right */}
        <div className="relative -z-10 min-h-36 flex-1 side:absolute side:inset-0">
          <img
            src={foundersHeroImg}
            alt="Основателите на Major Music School – Людмил с микрофон и Зара с цигулка"
            fetchPriority="high"
            className="absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_28%] side:w-[62%] side:object-[50%_35%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#240005] via-transparent via-45% to-transparent side:hidden" />
          <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-[#240005] to-transparent side:hidden" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-[#240005] from-38% via-[#240005]/70 via-52% to-transparent side:block" />
        </div>

        <div className="relative z-10 -mt-8 px-6 pb-8 md:px-16 md:pb-12 side:mt-0 side:flex side:flex-1 side:items-center side:pb-0 short:pb-5">
          <div className="max-w-xl side:max-w-[48%] side:xl:max-w-[38rem] short:max-w-[56%]">
            <h1 className="hero-rise m-0 font-display text-[clamp(2rem,9.4vw,3.75rem)] font-medium leading-[1.08] text-balance text-[#ffdfc0] side:text-[clamp(1.75rem,min(9.5vw-3.2rem,11vh),5.25rem)] side:leading-[1.05] side:text-wrap">
              Мястото, където талантът намира посока
            </h1>
            <p className="hero-rise mt-4 mb-6 max-w-md text-[15px] font-light leading-[1.6] text-[#ffdfc0]/85 md:mt-6 md:mb-9 md:text-[17px] md:leading-[1.7] short:mt-3 short:mb-4 short:text-[14px] short:leading-[1.5]" style={{ animationDelay: '120ms' }}>
              Индивидуални уроци за деца и възрастни при преподаватели с музикално образование и сценичен опит.
            </p>
            <div className="hero-rise flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <Link to="/contacts" className={`${btnPrimary} grow max-sm:px-5 max-sm:py-3 sm:grow-0 short:px-5 short:py-2.5`}>Запиши пробен урок</Link>
              <a href="#lessons" className={`${btnGhost} grow max-sm:px-5 max-sm:py-3 sm:grow-0 short:px-5 short:py-2.5`}>Виж уроците</a>
            </div>
          </div>
        </div>

        <ul className="relative z-10 m-0 hidden list-none sm:flex short:hidden flex-wrap gap-x-8 gap-y-2 border-t border-[#ffdfc0]/20 px-6 py-5 text-[15px] text-[#ffdfc0]/75 md:px-16">
          {['Пиано', 'Китара', 'Цигулка', 'Пеене', 'Саксофон', 'Арфа', 'Тромпет'].map(n => <li key={n}>{n}</li>)}
        </ul>
      </section>

      {/* Lessons – the two with their own page are the wine cards */}
      <section id="lessons" className="scroll-mt-4 px-4 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={heading}>Какво можеш да научиш</h2>
            <p className="mt-5 mb-0 text-[17px] font-light leading-[1.7] text-[#3f0008]">
              Всеки урок е индивидуален и се води според твоето ниво. Започни с пробен час и избери инструмента, който ти харесва.
            </p>
          </div>
          <ul className="m-0 mt-12 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {lessons.map(({ title, desc, icon, href }) => (
              <li key={title} className="flex">
                <Link
                  to={href ?? '/contacts'}
                  aria-label={href ? `${title} – научи повече` : `${title} – запиши час`}
                  className={`${lift} lesson-card group flex w-full flex-col p-7`}
                >
                  <span className="text-5xl text-(--card-icon)" aria-hidden="true">{icon}</span>
                  <h3 className="m-0 mt-8 font-display text-[1.75rem] font-medium leading-tight">{title}</h3>
                  <p className="mt-3 mb-7 text-[15px] font-light leading-[1.75]">{desc}</p>
                  <span className="mt-auto flex items-center justify-between border-t border-(--card-line) pt-5 text-[15px] font-medium">
                    {href ? 'Научи повече' : 'Запиши час'}
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About – the photo fills its half of the panel */}
      <section className="px-4 md:px-16">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-[#3f0008] shadow-xl shadow-[#3f0008]/20 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-4/3 lg:aspect-auto lg:min-h-140">
            <img src={heroSectionImg} alt="Учениците на Major Music School с учителката си" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
            <h2 className={headingLight}>Повече от школа – място за любов към изкуството</h2>
            <p className="mt-6 mb-0 text-[16px] font-light leading-[1.8] text-[#ffdfc0]">
              Major Music School е място, където изкуството вдъхновява, развива и събира хора с общи интереси.
            </p>
            <p className="mt-4 mb-8 text-[16px] font-light leading-[1.8] text-[#ffdfc0]">
              Макар музиката да е в сърцето на всичко, което правим, вярваме, че творчеството има много форми и заслужава пространство, в което да се развива свободно.
            </p>
            <Link to="/about-us" className={`${btnGhost} self-start`}>Научи повече за нас</Link>
          </div>
        </div>
      </section>

      {/* Studio – mirrored, on white */}
      <section className="px-4 pt-6 md:px-16 md:pt-10">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-white shadow-xl shadow-[#3f0008]/10 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-4/3 lg:order-2 lg:aspect-auto lg:min-h-130">
            <img src={phylosophyImg} alt="Звукозаписно студио" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
            <h2 className={heading}>Звукозаписно студио</h2>
            <p className="mt-6 mb-0 text-[16px] font-light leading-[1.8] text-[#3f0008]">
              Изготвяме професионален запис, микс и мастъринг, както и създаваме авторска музика, текст и аранжимент. Работим с всички музикални жанрове.
            </p>
            <p className="mt-4 mb-8 text-[16px] font-light leading-[1.8] text-[#3f0008]">
              От първата идея до готовата песен – ще бъдем до теб през целия процес.
            </p>
            <Link to="/contacts" className={`${btnDark} self-start`}>Свържи се със студиото</Link>
          </div>
        </div>
      </section>

      {/* Team */}
      <TeamRow />

      {/* Events */}
      <section className="px-4 pb-16 md:px-16 md:pb-24">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className={heading}>Събития и работилници</h2>
          <div className="mx-auto mt-12 grid max-w-sm gap-6 text-left md:max-w-none md:grid-cols-3">
            {events.map(({ id, date, title, img }) => (
              <Link key={id} to={`/events#${id}`} onClick={(e) => openEvent(e, id, navigate)} className={`${lift} group bg-white p-3 text-[#3f0008]`}>
                <div className="aspect-4/5 overflow-hidden rounded-xl">
                  <img src={img} alt={title} loading="lazy" className="h-full w-full object-cover transition-[scale] duration-500 group-hover:scale-104 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </div>
                <div className="px-3 pt-5 pb-3">
                  <p className="m-0 text-[14px] text-[#7a1020]">{date}</p>
                  <h3 className="m-0 mt-1 font-display text-xl font-medium">{title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/events" className={`${btnOutline} mt-10`}>Всички събития</Link>
        </div>
      </section>

      <Faq items={generalFaq} className="pb-16 md:pb-24" />

      {/* Final call to action */}
      <section className="px-4 pb-14 md:px-16 md:pb-24">
        <div className="mx-auto max-w-6xl rounded-2xl bg-[#ffdfc0]/55 px-5 py-12 text-center md:py-16">
          <h2 className={heading}>Готов ли си за първия урок?</h2>
          <p className="mx-auto mt-5 mb-8 max-w-md text-[17px] font-light leading-[1.7] text-[#3f0008]">
            Пиши ни или се обади. Ще изберем заедно инструмент и удобен час за пробен урок.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contacts" className={btnDark}>Запиши пробен урок</Link>
            <a href={`tel:${PHONE}`} className={btnOutline}><FaPhoneAlt aria-hidden="true" /> 0893 632 193</a>
          </div>
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default App
