import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'

const CLOUDINARY = 'https://res.cloudinary.com/s4o4wqaq/image/upload'
// Cut in on the two founders, so they fill the frame instead of the studio backdrop
const foundersImg = `${CLOUDINARY}/c_crop,x_0.12,y_0.19,w_0.82,h_0.66/w_1100,f_auto,q_auto/v1788891554/MEET_THE_FOUNDERS.jpg`
const pianoImg = `${CLOUDINARY}/f_auto,q_auto/w_1000/v1788891549/AboutUsLeft.png`
const cardImg = `${CLOUDINARY}/f_auto,q_auto/w_1000/v1788891548/IMG_2418.jpg`

const panel = 'mx-auto max-w-6xl overflow-hidden rounded-2xl'
const heading = 'm-0 font-display font-medium leading-[1.14] text-[clamp(1.75rem,3.6vw,2.75rem)]'
const body = 'm-0 text-[16px] font-light leading-[1.8]'
const text = 'flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16'
const button =
    'inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-medium no-underline transition-colors duration-300 ' +
    'focus-visible:outline-2 focus-visible:outline-offset-4'
const peachButton = `${button} bg-[#ffdfc0] text-[#3f0008] hover:bg-white focus-visible:outline-[#ffdfc0]`

function AboutUs() {
    return (
        <div className="overflow-x-hidden bg-[#fff5e9]">
            <Seo title="За нас" description="Научете повече за Major Music School в Пловдив – нашата история, философия и подход към музикалното обучение." />

            <Navbar />

            {/* Hero – the founders take half of the panel */}
            <section className="px-4 pt-4 md:px-16 md:pt-10">
                <div className={`${panel} grid bg-[#3f0008] shadow-xl shadow-[#3f0008]/20 lg:grid-cols-2`}>
                    <figure className="relative m-0 lg:order-2 lg:min-h-150">
                        <div className="relative aspect-square lg:absolute lg:inset-0 lg:aspect-auto">
                        <img
                            src={foundersImg}
                            alt="Людмил Харизанов с микрофон и Зара Илиева с цигулка, седнали гръб до гръб"
                            fetchPriority="high"
                            className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
                        />
                        </div>
                        <figcaption className="px-6 pt-4 text-center text-[13px] leading-snug text-[#ffdfc0]/85 md:text-[14px] lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-linear-to-t lg:from-[#120002] lg:via-[#120002]/75 lg:to-transparent lg:pt-14 lg:pb-4 lg:text-[#ffdfc0]">
                            Людмил Харизанов и Зара Илиева, основатели на Major Music School
                        </figcaption>
                    </figure>
                    <div className={`${text} items-center text-center lg:items-start lg:text-left`}>
                        <h1 className="hero-rise m-0 font-display text-[clamp(2rem,3.7vw,3.25rem)] font-medium leading-[1.1] text-balance text-[#ffdfc0]">
                            Мястото, където талантът намира своята посока
                        </h1>
                        <div className="hero-rise mt-8 w-full sm:w-auto" style={{ animationDelay: '150ms' }}>
                            <Link to="/contacts" className={`${peachButton} w-full sm:w-auto`}>Свържи се с нас</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Story */}
            <section className="px-4 pt-6 md:px-16 md:pt-10">
                <div className={`${panel} grid bg-white text-[#3f0008] shadow-lg shadow-[#3f0008]/8 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div className="relative aspect-4/5 sm:aspect-4/3 lg:aspect-auto lg:min-h-150">
                        <img src={pianoImg} alt="Бяло пиано с часовник и цветя в школата" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_45%]" />
                    </div>
                    <div className={text}>
                        <h2 className={heading}>Как се роди Major Music School</h2>
                        <p className="mt-6 mb-0 font-display text-[clamp(1.2rem,1.8vw,1.45rem)] leading-[1.55] text-[#7a1020]">
                            Major Music School се роди от една обща идея – да създадем място, в което музиката не е просто урок, а преживяване.
                        </p>
                        <p className={`${body} mt-6`}>
                            Място, където хората идват с желание, развиват своя талант, изграждат увереност и намират вдъхновение.
                        </p>
                        <p className={`${body} mt-4`}>
                            Като професионални музиканти знаем колко важен е първият досег с изкуството. Именно затова създадохме школа, в която обучението съчетава професионален подход, индивидуално отношение и приятелска среда. За нас всеки ученик има свой собствен път и заслужава внимание, подкрепа и възможност да се развива със собствено темпо.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission – the belief set large on its own */}
            <section className="px-4 py-16 text-center text-[#3f0008] md:px-16 md:py-24">
                <div className="mx-auto max-w-5xl">
                    <h2 className="m-0 text-[17px] font-medium text-[#7a1020]">Нашата мисия</h2>
                    <p className="mx-auto mt-5 mb-0 max-w-4xl font-display text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.16] text-balance">
                        Вярваме, че изкуството има силата да променя хора.
                    </p>
                    <div className="mt-10 grid gap-5 text-left md:mt-14 md:grid-cols-2">
                        <p className={`${body} rounded-2xl bg-[#ffdfc0] p-7 md:p-9`}>
                            Нашата мисия е да изграждаме среда, в която деца и възрастни откриват своя потенциал, развиват увереност и изразяват себе си чрез музиката.
                        </p>
                        <p className={`${body} rounded-2xl bg-[#ffdfc0] p-7 md:p-9`}>
                            За нас обучението не се измерва само с научените произведения. То е процес, който изгражда дисциплина, постоянство, креативност и смелост да излезеш на сцената и да покажеш това, което можеш.
                        </p>
                    </div>
                </div>
            </section>

            {/* What makes the school different */}
            <section className="px-4 pb-16 md:px-16 md:pb-24">
                <div className={`${panel} grid bg-[#3f0008] text-[#ffdfc0] shadow-xl shadow-[#3f0008]/20 lg:grid-cols-[1.2fr_0.8fr]`}>
                    <div className="relative aspect-4/5 sm:aspect-4/3 lg:order-2 lg:aspect-auto">
                        <img src={cardImg} alt="Визитна картичка на Major Music School" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_52%]" />
                    </div>
                    <div className={text}>
                        <h2 className={heading}>Какво прави Major Music School различно?</h2>
                        <p className={`${body} mt-6`}>
                            За нас музикалното образование не приключва с края на урока. Стремим се да изградим творческа общност, в която ученици, преподаватели и любители на изкуството се срещат, вдъхновяват се и създават заедно.
                        </p>
                        <p className={`${body} mt-4`}>
                            Освен индивидуалните и груповите уроци, организираме концерти, творчески събития и различни арт инициативи, които дават възможност на нашите ученици да трупат сценичен опит, увереност и незабравими спомени.
                        </p>
                        <p className={`${body} mt-4`}>
                            Нашата визия е Major Music School да бъде място, което обединява хората чрез изкуството и допринася за развитието на културния живот в Пловдив.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link to="/contacts" className={peachButton}>Свържи се с нас</Link>
                            <Link to="/events" className={`${button} border border-[#ffdfc0]/50 text-[#ffdfc0] hover:bg-[#ffdfc0]/10 focus-visible:outline-[#ffdfc0]`}>
                                Виж събитията
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default AboutUs
