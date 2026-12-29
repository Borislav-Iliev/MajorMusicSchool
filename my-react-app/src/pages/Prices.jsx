import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Seo, { SITE_URL } from '../components/Seo'
import Footer from '../components/Footer'
import PriceCard from '../components/PriceCard'
import prices from '../data/prices.json'

const pricesHeroImg = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto,w_1600/v1788891553/PricesBackground.png'

const categories = [
    { label: 'Уроци', value: 'Индивидуални' },
    { label: 'Групови уроци', value: 'Групови' },
    { label: 'Звукозаписно студио', value: 'Звукозаписно студио' },
]

const button =
    't-press block rounded-full px-7 py-3.5 text-center text-[15px] font-medium no-underline ' +
    'focus-visible:outline-2 focus-visible:outline-offset-4'
const buttonDark = `${button} bg-[#3f0008] text-[#ffdfc0] hover:bg-[#5a0d18] focus-visible:outline-[#3f0008]`

// The same price list in machine-readable form
const offers = prices.map((p) => {
    const amount = p.monthlyPrice ?? p.lessonPrice
    const unit = p.monthlyPrice ? (p.priceUnit === '' ? '' : ' на месец') : ' на урок'
    return {
        '@type': 'Offer',
        name: p.title,
        category: p.category,
        ...(amount && { price: amount, priceCurrency: 'EUR' }),
        description: [amount ? `${amount} €${unit}` : p.priceNote, p.subtitle, amount && p.priceNote].filter(Boolean).join('. '),
    }
})

function Prices() {
    const [activeCategory, setActiveCategory] = useState(categories[0].value)
    const activeIndex = categories.findIndex((c) => c.value === activeCategory)

    return (
        <div className="overflow-x-hidden bg-[#fff5e9]">
            <Seo title="Цени" description="Цени на индивидуални и групови уроци по музика в Major Music School, Пловдив. Прозрачни цени и абонаменти." />

            <script type="application/ld+json">{JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'MusicSchool',
                '@id': `${SITE_URL}/#school`,
                name: 'Major Music School',
                hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Цени', itemListElement: offers },
            })}</script>

            <Navbar />

            {/* Header – title on wine, photo beside it, in one panel */}
            <header className="px-4 pt-4 md:px-16 md:pt-10">
                <div className="mx-auto flex max-w-6xl flex-col-reverse overflow-hidden rounded-2xl bg-[#3f0008] shadow-xl shadow-[#3f0008]/20 lg:grid lg:h-105 lg:grid-cols-[1fr_1.6fr]">
                    <div className="hero-rise flex flex-col justify-center px-6 py-8 text-center lg:px-12 lg:py-0 lg:text-left">
                        <h1 className="m-0 font-display text-[clamp(3.25rem,8vw,6rem)] font-medium leading-none text-[#ffdfc0]">
                            Цени
                        </h1>
                        <p className="mt-4 mb-0 font-display text-[clamp(1.25rem,2.2vw,1.625rem)] leading-snug text-balance text-[#fff5e9]">
                            Инвестирай в таланта си!
                        </p>
                        <p className="mx-auto mt-6 mb-0 w-fit border-t border-[#ffdfc0]/30 pt-5 text-[15px] text-[#ffdfc0]/85 lg:mx-0">
                            Първият урок е безплатен.
                        </p>
                    </div>
                    <div className="relative aspect-4/3 sm:aspect-video lg:aspect-auto">
                        <img
                            src={pricesHeroImg}
                            alt="Цигулка и лък върху отворени ноти"
                            className="absolute inset-0 h-full w-full object-cover object-[65%_70%]"
                        />
                    </div>
                </div>
            </header>

            <section className="px-4 py-12 md:px-16 md:py-20">
                {/* Category switch – the pill slides to the chosen one */}
                <div role="group" aria-label="Вид услуга" className="relative mx-auto mb-12 grid max-w-xl grid-cols-3 rounded-full bg-[#3f0008]/8 p-1.5 md:mb-16">
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] rounded-full bg-[#3f0008] transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                        style={{ translate: `${activeIndex * 100}% 0` }}
                    />
                    {categories.map(({ label, value }) => (
                        <button
                            key={value}
                            type="button"
                            onClick={() => setActiveCategory(value)}
                            aria-pressed={activeCategory === value}
                            className={`relative min-h-12 cursor-pointer rounded-full border-none bg-transparent px-2 text-[13px] leading-tight font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f0008] sm:text-[15px] ${
                                activeCategory === value ? 'text-[#ffdfc0]' : 'text-[#3f0008]'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* All three lists are in the page, so search and AI tools read every price; one shows at a time */}
                {categories.map(({ value }) => (
                    <div key={value} hidden={value !== activeCategory} className="animate-page-enter mx-auto grid max-w-md grid-cols-1 gap-x-6 gap-y-8 lg:max-w-6xl lg:grid-cols-3">
                        {prices.filter((p) => p.category === value).map((price) => (
                            <PriceCard key={price.id} {...price} />
                        ))}
                    </div>
                ))}
            </section>

            {/* Good to know – the free first lesson leads */}
            <section className="px-4 pb-14 md:px-16 md:pb-24">
                <div className="mx-auto grid max-w-6xl gap-8 rounded-2xl bg-[#ffdfc0]/55 px-5 py-9 sm:px-10 md:grid-cols-[1.2fr_1fr] md:gap-14 md:py-12">
                    <div>
                        <h2 className="m-0 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] text-[#3f0008]">
                            Пробен урок
                        </h2>
                        <p className="mt-4 mb-7 max-w-md text-[17px] font-light leading-[1.75] text-[#3f0008]">
                            Първият урок е безплатен, за да се запознаете с инструмента, преподавателя и начина на работа.
                        </p>
                        <Link to="/contacts" className={`${buttonDark} sm:inline-block`}>Запиши пробен урок</Link>
                    </div>
                    <div className="flex flex-col justify-center gap-6 border-t border-[#3f0008]/20 pt-7 text-[#3f0008] md:border-t-0 md:border-l md:pt-0 md:pl-14">
                        <div>
                            <h3 className="m-0 font-display text-xl font-medium">Гъвкав график</h3>
                            <p className="mt-2 mb-0 text-[15px] font-light leading-[1.75]">
                                Уроците се планират спрямо вашата заетост – в удобно време за вас.
                            </p>
                        </div>
                        <div>
                            <h3 className="m-0 font-display text-xl font-medium">Свържете се с нас</h3>
                            <p className="mt-2 mb-0 text-[15px] font-light leading-[1.75]">
                                За повече информация ни пишете на лично съобщение в{' '}
                                <a
                                    href="https://www.instagram.com/majormusicschool/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-[#3f0008] underline underline-offset-4 hover:text-[#7a1020]"
                                >
                                    Instagram
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default Prices
