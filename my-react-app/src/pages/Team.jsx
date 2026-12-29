import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo, { SITE_URL } from '../components/Seo'
import Footer from '../components/Footer'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto,w_900'
const team1Img = `${CLOUDINARY}/v1788891551/IMG_8311.jpg`
const team2Img = `${CLOUDINARY}/v1788891553/IMG_8319.jpg`
const team3Img = `${CLOUDINARY}/v1788891553/IMG_8315.jpg`
const team4Img = `${CLOUDINARY}/v1788891552/IMG_8312.jpg`
const team5Img = `${CLOUDINARY}/v1788891553/IMG_8313.jpg`
const team6Img = `${CLOUDINARY}/v1788891553/IMG_8314.jpg`
const team7Img = `${CLOUDINARY}/v1788891553/IMG_8316.jpg`

const members = [
    {
        img: team1Img,
        name: 'Людмил Харизанов',
        role: 'Преподавател по пеене',
        about: 'Людмил Харизанов е преподавател по поп и джаз пеене, тонрежисьор и основател на Major Music School. Вече повече от пет години работи с деца и възрастни, съчетавайки съвременни методи на обучение, индивидуален подход и богат практически опит.',
        info: [
            { label: 'Специалност', value: 'Поп и джаз пеене' },
            { label: 'Опит', value: 'Над 5 години' },
            { label: 'Образование', value: 'НУМТИ „Добрин Петков" · АМТИИ „Проф. Асен Диамандиев"' },
            { label: 'Допълнително', value: 'Sound Ninja Academy — Music Production, Mixing & Mastering' },
        ],
    },
    {
        img: team2Img,
        name: 'Зара Илиева',
        role: 'Преподавател по цигулка',
        about: 'Зара Илиева е преподавател по цигулка и основател на Major Music School. Носител е на множество отличия от национални и международни конкурси. Работи с деца повече от три години, съчетавайки професионална подготовка, индивидуален подход и отдаденост към всеки свой ученик.',
        info: [
            { label: 'Специалност', value: 'Цигулка' },
            { label: 'Опит', value: 'Над 3 години' },
            { label: 'Образование', value: 'НУМТИ „Добрин Петков" · АМТИИ „Проф. Асен Диамандиев"' },
            { label: 'Допълнително', value: 'Магистратура по изпълнителско изкуство — цигулка' },
        ],
    },
    {
        img: team4Img,
        name: 'Николай Бобчев',
        role: 'Преподавател по китара, бас китара и саксофон',
        about: 'Преподавател по китара, бас китара и саксофон в Major Music School. С богат опит в различни музикални жанрове и индивидуален подход, той помага на учениците да развият техника, музикалност и любов към инструмента.',
        info: [
            { label: 'Специалности', value: 'Китара, бас китара и саксофон' },
            { label: 'Жанрове', value: 'Поп, рок, джаз, класика' },
            { label: 'Подход', value: 'Индивидуален, съобразен с нивото и целите на ученика' },
        ],
    },
    {
        img: team3Img,
        name: 'Веселина Йозова',
        role: 'Преподавател по народно пеене',
        about: 'Веселина Йозова е преподавател по народно пеене в Major Music School. С любов към българския фолклор и индивидуален подход към всеки ученик, тя вдъхновява децата да развиват своя глас и да открият красотата на народната музика.',
        info: [
            { label: 'Специалност', value: 'Народно пеене' },
            { label: 'Образование', value: 'СУ „Любен Каравелов" · АМТИИ „Проф. Асен Диамандиев"' },
            { label: 'Специализация', value: 'Педагогика на обучението по музика с народно пеене' },
            { label: 'Подход', value: 'Вокално развитие и любов към българския фолклор' },
        ],
    },
    {
        img: team5Img,
        name: 'Йоан Хубенов',
        role: 'Преподавател по пиано',
        about: 'Йоан Хубенов завършва НУМТИ „Добрин Петков" – Пловдив с отличие, а след това продължава образованието си в НМА „Проф. Панчо Владигеров" – София, където завършва двойна магистратура – хорово дирижиране и хармония и пиано. В Major Music School преподава пиано, като съчетава сериозната си музикална подготовка с индивидуален подход към всеки ученик.',
        info: [
            { label: 'Специалност', value: 'Пиано' },
            { label: 'Образование', value: 'НУМТИ „Добрин Петков" · НМА „Проф. Панчо Владигеров"' },
            { label: 'Квалификация', value: 'Двойна магистратура – хорово дирижиране и хармония и пиано' },
            { label: 'Опит', value: 'Преподава от 23-годишна възраст в НУМТИ „Добрин Петков" и НМУ „Любомир Пипков"' },
        ],
    },
    {
        img: team6Img,
        name: 'Михаела Сярова',
        role: 'Преподавател по арфа',
        about: 'Михаела Сярова свири на арфа от 7-годишна възраст. Завършва НУМТИ „Добрин Петков" – Пловдив, а след това продължава образованието си в АМТИИ „Проф. Асен Диамандиев" със специалност педагогика на обучението по музика. От една година преподава на деца и им помага да направят своите първи стъпки в света на арфата, като съчетава професионалната подготовка с индивидуален подход и внимание към всеки ученик.',
        info: [
            { label: 'Специалност', value: 'Арфа' },
            { label: 'Опит', value: 'Свири на арфа от 7-годишна възраст · Над 1 година като преподавател' },
            { label: 'Образование', value: 'НУМТИ „Добрин Петков" · АМТИИ „Проф. Асен Диамандиев" – Педагогика на обучението по музика' },
            { label: 'Подход', value: 'Индивидуален подход и внимание към всеки ученик' },
        ],
    },
    {
        img: team7Img,
        name: 'Шукрю Ахмедов',
        role: 'Преподавател по тромпет',
        about: 'Шукрю Ахмедов завършва Музикалното училище в Бургас със специалност тромпет, а след това продължава образованието си в АМТИИ „Проф. Асен Диамандиев" – Пловдив, със специалност Изпълнителско изкуство с тромпет. Преподава на деца и възрастни, като съчетава професионалната си подготовка с богат сценичен опит.',
        info: [
            { label: 'Специалност', value: 'Тромпет' },
            { label: 'Образование', value: 'Музикално училище – Бургас · АМТИИ „Проф. Асен Диамандиев" – Изпълнителско изкуство с тромпет' },
            { label: 'Опит', value: 'Богат сценичен опит – свири в различни оркестри и бендове' },
            { label: 'Интереси', value: 'Джаз и джаз тромпет' },
        ],
    }
]

const PAGE_SIZE = 4;

// Builds a compact page list, e.g. [1, '…', 4, 5, 6, '…', 12]
function getPageItems(current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
    const items = [1]
    const start = Math.max(2, current - 1)
    const end = Math.min(total - 1, current + 1)
    if (start > 2) items.push('…')
    for (let i = start; i <= end; i++) items.push(i)
    if (end < total - 1) items.push('…')
    items.push(total)
    return items
}

const navBtn =
    'flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#3f0008]/30 bg-transparent px-5 text-[15px] text-[#3f0008] transition-colors duration-200 ' +
    'hover:bg-[#3f0008] hover:text-[#ffdfc0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f0008] ' +
    'disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#3f0008]'

const memberId = (index) => `teacher-${index + 1}`

function Team() {
    const [searchParams, setSearchParams] = useSearchParams()
    const totalPages = Math.ceil(members.length / PAGE_SIZE)
    const requested = parseInt(searchParams.get('page'), 10)
    const page = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), totalPages) : 1
    const firstIndex = (page - 1) * PAGE_SIZE
    const shownCount = Math.min(PAGE_SIZE, members.length - firstIndex)
    const cardsSectionRef = useRef(null)
    // A teacher picked from the line-up who is on another page: scroll once that page has rendered
    const pendingId = useRef(null)

    useEffect(() => {
        if (!pendingId.current) return
        document.getElementById(pendingId.current)?.scrollIntoView()
        pendingId.current = null
    }, [page])

    const goToMember = (index) => {
        const target = Math.floor(index / PAGE_SIZE) + 1
        if (target === page) {
            document.getElementById(memberId(index))?.scrollIntoView()
            return
        }
        pendingId.current = memberId(index)
        setSearchParams(target === 1 ? {} : { page: String(target) })
    }

    const goToPage = (next) => {
        if (next < 1 || next > totalPages || next === page) return
        setSearchParams(next === 1 ? {} : { page: String(next) })
        // Scroll only on an explicit page change, never on load
        const el = cardsSectionRef.current
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 80
            window.scrollTo({ top, behavior: 'smooth' })
        }
    }

    return (
        <div className="overflow-x-hidden bg-[#fff5e9]">
            <Seo title="Екип" description="Запознайте се с преподавателите в Major Music School – опитни музиканти и педагози в Пловдив." />

            <script type="application/ld+json">{JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': members.map(({ name, role, about, img, info }) => ({
                    '@type': 'Person',
                    name,
                    jobTitle: role,
                    description: about,
                    image: img,
                    knowsAbout: info[0].value,
                    worksFor: { '@type': 'MusicSchool', '@id': `${SITE_URL}/#school`, name: 'Major Music School' },
                })),
            })}</script>

            <Navbar />

            {/* Header – everyone at once; pick a face to jump to that teacher */}
            <header className="bg-[#3f0008] px-4 pt-9 pb-8 md:px-16 md:pt-14 md:pb-12">
                <div className="mx-auto max-w-6xl">
                    <h1 className="hero-rise m-0 text-center font-display text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.12] text-[#ffdfc0]">
                        Запознайте се с екипа
                    </h1>
                    <ul className="m-0 mt-8 flex list-none flex-wrap justify-center gap-x-2 gap-y-5 p-0 md:mt-12 lg:flex-nowrap lg:gap-3">
                        {members.map(({ img, name }, i) => (
                            <li key={name} className="hero-rise w-[calc(25%-6px)] lg:w-auto lg:flex-1" style={{ animationDelay: `${100 + i * 60}ms` }}>
                                <button
                                    type="button"
                                    onClick={() => goToMember(i)}
                                    aria-label={`Виж ${name}`}
                                    className="group block w-full cursor-pointer border-none bg-transparent p-0 text-[#ffdfc0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]"
                                >
                                    <span className="block aspect-2/3 overflow-hidden rounded-md">
                                        <img
                                            src={img.replace('w_900', 'w_400')}
                                            alt=""
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106 motion-reduce:transition-none"
                                        />
                                    </span>
                                    <span className="mt-2 block font-display text-[13px] sm:text-[17px]">{name.split(' ')[0]}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </header>

            <section ref={cardsSectionRef} className="px-4 py-10 md:px-16 md:py-20">
                <div key={page} className="animate-page-enter mx-auto flex max-w-5xl flex-col gap-8 md:gap-12">
                    {members.map(({ img, name, role, about, info }, i) => (
                        <article
                            key={name}
                            id={memberId(i)}
                            hidden={i < firstIndex || i >= firstIndex + PAGE_SIZE}
                            className="group flex scroll-mt-6 flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-[#3f0008]/10 transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#3f0008]/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:flex-row md:even:flex-row-reverse"
                        >
                            {/* Portrait runs the full height of the card */}
                            <div className="relative aspect-4/5 shrink-0 overflow-hidden sm:aspect-square md:aspect-auto md:min-h-120 md:w-[42%]">
                                <img
                                    src={img}
                                    alt={name}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover object-[50%_15%] transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                />
                            </div>

                            <div className="flex-1 px-5 py-7 sm:px-8 md:px-10 md:py-10">
                                <h2 className="m-0 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-medium leading-[1.15] text-[#3f0008]">
                                    {name}
                                </h2>
                                <p className="mt-2 mb-0 text-[16px] text-[#7a1020]">{role}</p>
                                <p className="mt-5 mb-7 text-[15px] font-light leading-[1.8] text-[#3f0008] md:text-[16px]">{about}</p>

                                <dl className="m-0 border-t border-[#3f0008]/15">
                                    {info.map(({ label, value }) => (
                                        <div key={label} className="grid gap-1 border-b border-[#3f0008]/15 py-3 last:border-b-0 last:pb-0 sm:grid-cols-[8.5rem_1fr] sm:gap-4 md:grid-cols-1 md:gap-1 lg:grid-cols-[8.5rem_1fr] lg:gap-4">
                                            <dt className="text-[13px] leading-6 text-[#7a1020]">{label}</dt>
                                            <dd className="m-0 text-[14px] leading-6 text-[#3f0008]">
                                                {value.split(' · ').map((line) => <span key={line} className="block">{line}</span>)}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </article>
                    ))}
                </div>

                {/* ══ PAGINATION ══ */}
                {totalPages > 1 && (
                    <nav aria-label="Страници с преподаватели" className="max-w-5xl mx-auto mt-12 flex flex-col items-center gap-4">
                        <div className="flex items-center justify-center gap-2 flex-wrap">
                            <button
                                onClick={() => goToPage(page - 1)}
                                disabled={page === 1}
                                className={navBtn}
                                aria-label="Предишна страница"
                            >
                                <span aria-hidden="true">&#8592;</span>
                                <span className="hidden sm:inline">Назад</span>
                            </button>

                            {getPageItems(page, totalPages).map((item, i) =>
                                item === '…' ? (
                                    <span key={`gap-${i}`} aria-hidden="true" className="w-6 text-center text-[#3f0008]/40">…</span>
                                ) : (
                                    <button
                                        key={item}
                                        onClick={() => goToPage(item)}
                                        aria-label={`Страница ${item}`}
                                        aria-current={page === item ? 'page' : undefined}
                                        className={`size-11 cursor-pointer rounded-full border text-[15px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f0008] ${page === item ? 'bg-[#3f0008] text-[#ffdfc0] border-[#3f0008]' : 'bg-transparent text-[#3f0008] border-[#3f0008]/30 hover:bg-[#3f0008]/10'}`}
                                    >
                                        {item}
                                    </button>
                                )
                            )}

                            <button
                                onClick={() => goToPage(page + 1)}
                                disabled={page === totalPages}
                                className={navBtn}
                                aria-label="Следваща страница"
                            >
                                <span className="hidden sm:inline">Напред</span>
                                <span aria-hidden="true">&#8594;</span>
                            </button>
                        </div>

                        <p className="text-[14px] text-[#3f0008]/70" aria-live="polite">
                            Показани {firstIndex + 1}–{firstIndex + shownCount} от {members.length} преподаватели
                        </p>
                    </nav>
                )}
            </section>

            <Footer />

        </div>
    )
}

export default Team