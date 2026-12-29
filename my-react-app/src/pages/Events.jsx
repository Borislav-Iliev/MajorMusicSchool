import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'

const UPLOAD = 'https://res.cloudinary.com/s4o4wqaq/image/upload'
const CLOUDINARY = `${UPLOAD}/f_auto,q_auto,w_900`
// Close-up of the artwork on a poster, used in the header. `crop` is in the poster's own pixels.
const artwork = (crop, poster) => `${UPLOAD}/c_crop,${crop}/c_scale,w_600/f_auto,q_auto/${poster}`

const events = [
    {
        img: `${CLOUDINARY}/v1788891550/Event1.png`,
        id: 'panel',
        art: artwork('x_1707,y_2033,w_1626,h_1626', 'v1788891550/Event1.png'),
        shape: 'rounded-full aspect-square',
        date: '2026-09-19',
        time: '19:00',
        title: '3D пано с релефна техника',
        desc: 'На 19 септември ви каним на творческа вечер в Major Music School, посветена на изработката на 3D релефно пано. \
        Ще създадете собствено пано стъпка по стъпка, дори да нямате предишен опит в рисуването или релефното изкуство. \
        Местата са ограничени. Запишете се предварително и бъдете част от нашата следваща арт вечер.',
    },
    {
        img: `${CLOUDINARY}/v1788891550/Event2.png`,
        id: 'notebooks',
        art: artwork('x_1610,y_2378,w_823,h_1148', 'v1788891550/Event2.png'),
        shape: 'rounded-md aspect-5/7',
        date: '2026-09-25',
        time: '19:00',
        title: 'Изработване на тефтери',
        desc: 'Каним ви на творческа вечер, в която ще превърнете обикновения тефтер в нещо лично и създадено изцяло от вас. \
        Ще имате възможност да изберете своя дизайн, да експериментирате с различни материали и да създадете тефтер, който носи вашия почерк – за идеи, планове, записки или просто за вдъхновение. \
        Не е необходим предишен опит. Само желание да творите. \
        Местата са ограничени. Запазете своето участие предварително.',
    },
    {
        img: `${CLOUDINARY}/v1788891551/Event3.png`,
        id: 'decoupage',
        art: artwork('x_1875,y_2155,w_1320,h_1370', 'v1788891551/Event3.png'),
        shape: 'rounded-sm aspect-square',
        date: '2026-09-26',
        time: '19:00',
        title: 'Декупаж и рисуване',
        desc: 'Каним ви на уютна творческа вечер, посветена на декупажа – време да създадете нещо красиво със собствените си ръце и да се откъснете от ежедневието. \
        Ще работим с различни декоративни елементи и техники, с които всеки ще може да създаде свой уникален предмет, независимо дали има предишен опит. \
        А към творческата част ще добавим и чаша вино, добра компания и музика. \
        Не е необходим предишен опит. Всички материали са осигурени. \
        Местата са ограничени, затова е необходимо предварително записване.',
    },
]

const formatDate = (date) =>
    new Date(`${date}T00:00`).toLocaleDateString('bg-BG', { day: 'numeric', month: 'long', year: 'numeric' })

const heading = 'm-0 font-display font-medium leading-[1.12] text-[#3f0008] text-[clamp(1.75rem,4.2vw,3.25rem)]'
const button =
    't-press flex justify-center rounded-full px-7 py-3.5 text-[15px] font-medium no-underline ' +
    'focus-visible:outline-2 focus-visible:outline-offset-4 sm:inline-flex'
const buttonDark = `${button} bg-[#3f0008] text-[#ffdfc0] hover:bg-[#5a0d18] focus-visible:outline-[#3f0008]`

function Events() {
    const viewer = useRef(null)
    // Kept after closing, so the poster stays visible while the dialog fades out.
    const [poster, setPoster] = useState(null)

    const openPoster = (event) => {
        setPoster(event)
        viewer.current.showModal()
    }

    return (
        <div className="overflow-x-hidden bg-[#fff5e9]">
            <Seo title="Събития" description="Концерти, рецитали и събития на Major Music School в Пловдив." />

            <Navbar />

            {/* Header – what you take home from each evening; every piece jumps to its event */}
            <header className="bg-[#3f0008] px-5 pt-10 pb-12 md:px-16 md:pt-16 md:pb-20">
                <div className="mx-auto grid max-w-6xl items-end gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
                    <div>
                        <h1 className="hero-rise m-0 font-display text-[clamp(3rem,7vw,5.5rem)] font-medium leading-none text-[#ffdfc0]">
                            Събития
                        </h1>
                        <p className="hero-rise mt-6 mb-0 max-w-md text-[17px] font-light leading-[1.7] text-[#ffdfc0]/85" style={{ animationDelay: '120ms' }}>
                            Творчески вечери под фона на класическа музика в Major Music School, ул. „Захари Стоянов“ 69.
                        </p>
                    </div>

                    <ul className="m-0 grid list-none grid-cols-[1fr_0.72fr_0.9fr] items-end gap-3 p-0 sm:gap-6">
                        {events.map(({ id, art, shape, title }, i) => (
                            <li key={id} className="hero-rise" style={{ animationDelay: `${200 + i * 120}ms` }}>
                                <a
                                    href={`#${id}`}
                                    className="group block text-[#ffdfc0] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]"
                                >
                                    <img
                                        src={art}
                                        alt=""
                                        className={`w-full object-cover shadow-2xl shadow-black/40 transition-transform duration-300 group-hover:-translate-y-2 motion-reduce:transition-none ${shape}`}
                                    />
                                    {/* Fixed height keeps the three pieces on one baseline */}
                                    <span className="mt-4 block h-[3lh] font-display text-[14px] leading-snug sm:h-[2lh] sm:text-[17px]">
                                        {title}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </header>

            <section className="px-5 py-14 md:px-16 md:py-24">
                <div className="mx-auto max-w-6xl">
                    <h2 className={heading}>Предстоящи събития</h2>

                    <div className="mt-10 space-y-16 md:mt-14 md:space-y-24">
                        {events.map(({ id, img, date, time, title, desc }) => (
                            <article key={id} id={id} className="scroll-mt-8 grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                                <button
                                    type="button"
                                    onClick={() => openPoster({ img, title })}
                                    aria-label={`Увеличи плаката: ${title}`}
                                    className="mx-auto block w-full max-w-md cursor-zoom-in border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f0008]"
                                >
                                    <img
                                        src={img}
                                        alt=""
                                        width="900"
                                        height="1125"
                                        className="h-auto w-full rounded-md shadow-xl shadow-[#3f0008]/20"
                                    />
                                </button>
                                <div>
                                    <p className="m-0 font-display text-[clamp(1.4rem,2.6vw,2rem)] text-[#7a1020]">
                                        <time dateTime={`${date}T${time}`}>{formatDate(date)}, {time} ч.</time>
                                    </p>
                                    <h3 className="mt-3 mb-6 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium leading-[1.15] text-[#3f0008]">
                                        {title}
                                    </h3>
                                    <p className="mt-0 mb-8 max-w-xl text-[16px] font-light leading-[1.8] text-[#3f0008] md:text-[17px]">
                                        {desc}
                                    </p>
                                    <Link to="/contacts" className={buttonDark}>Запази своето място</Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#ffdfc0]/55 px-5 py-14 md:px-16 md:py-20">
                <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <h2 className={`${heading} max-w-2xl`}>Предложете събитие, което желаете да организираме</h2>
                    <Link
                        to="/contacts"
                        className={`${button} shrink-0 border border-[#3f0008] text-[#3f0008] hover:bg-[#3f0008] hover:text-[#ffdfc0] focus-visible:outline-[#3f0008]`}
                    >
                        Предложете събитие
                    </Link>
                </div>
            </section>

            <Footer />

            {/* Poster viewer – tap anywhere or press Escape to close */}
            <dialog
                ref={viewer}
                onClick={() => viewer.current.close()}
                aria-label={poster ? `Плакат: ${poster.title}` : undefined}
                className="t-modal m-auto max-h-none max-w-none cursor-zoom-out overflow-visible border-none bg-transparent p-0 backdrop:bg-[#240005]/90"
            >
                {poster && (
                    <img
                        src={poster.img.replace('w_900', 'w_1600')}
                        alt={`Плакат: ${poster.title}`}
                        className="block aspect-4/5 h-[min(80svh,115vw)] rounded-md object-contain"
                    />
                )}
                <button
                    type="button"
                    aria-label="Затвори"
                    className="t-press absolute -top-14 right-0 flex size-11 cursor-pointer items-center justify-center rounded-full border-none bg-[#ffdfc0] text-2xl leading-none text-[#3f0008]"
                >
                    &times;
                </button>
            </dialog>
        </div>
    )
}

export default Events
