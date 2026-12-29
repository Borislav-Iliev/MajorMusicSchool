import { Link } from 'react-router-dom'
import { FaPhoneAlt } from 'react-icons/fa'
import Navbar from './Navbar'
import Seo, { SITE_URL } from './Seo'
import Footer from './Footer'
import PriceCard from './PriceCard'
import Faq from './Faq'
import { courseFaq } from '../data/faq'
import prices from '../data/prices.json'

const PHONE = '+359893641786'

const btnPrimary =
  't-press inline-flex items-center justify-center gap-3 rounded-full bg-[#ffdfc0] px-7 py-3.5 text-[15px] font-medium text-[#3f0008] no-underline ' +
  'transition-colors duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]'
const btnGhost =
  't-press inline-flex items-center justify-center gap-3 rounded-full border border-[#ffdfc0]/50 px-7 py-3.5 text-[15px] font-medium text-[#ffdfc0] no-underline ' +
  'transition-colors duration-300 hover:bg-[#ffdfc0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]'

const btnBase =
  't-press inline-flex items-center justify-center gap-3 rounded-full border border-[#3f0008] px-7 py-3.5 text-[15px] font-medium no-underline ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f0008]'
const btnDark = `${btnBase} bg-[#3f0008] text-[#ffdfc0] hover:bg-[#5a0d18]`
const btnOutline = `${btnBase} text-[#3f0008] hover:bg-[#3f0008] hover:text-[#ffdfc0]`
const heading = 'm-0 font-display text-[clamp(2rem,4.5vw,3rem)] font-medium leading-[1.15] text-balance text-[#3f0008]'

function CoursePage({ name, seoDescription, intro, instrument, skillsTitle, skills, teacher }) {
  const packages = prices.filter((p) => p.id.startsWith('individual'))

  return (
    <div className="overflow-x-hidden bg-[#fff5e9]">
      <Seo
        title={`${name} в Пловдив`}
        description={seoDescription}
      />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Course',
            name,
            description: seoDescription,
            inLanguage: 'bg',
            provider: { '@type': 'MusicSchool', '@id': `${SITE_URL}/#school`, name: 'Major Music School', url: SITE_URL },
            offers: { '@type': 'Offer', category: 'Paid', price: packages[0].lessonPrice, priceCurrency: 'EUR' },
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: 'Onsite',
              location: 'ул. Захари Стоянов №69, Пловдив',
              instructor: { '@type': 'Person', name: teacher.name },
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Major Music School', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name },
            ],
          },
        ],
      })}</script>

      <Navbar />

      {/* Hero – text beside something the visitor can play */}
      <header className="px-4 pt-4 md:px-16 md:pt-10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-2xl bg-[#3f0008] px-5 py-10 shadow-xl shadow-[#3f0008]/20 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-14 lg:py-14">
          <div className="text-center lg:text-left">
            <h1 className="hero-rise m-0 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[1.08] text-balance text-[#ffdfc0]">
              {name} в Пловдив
            </h1>
            <p className="hero-rise mx-auto mt-6 mb-9 max-w-md text-[17px] font-light leading-[1.7] text-[#ffdfc0]/85 lg:mx-0" style={{ animationDelay: '120ms' }}>
              {intro}
            </p>
            <div className="hero-rise flex flex-wrap justify-center gap-3 lg:justify-start" style={{ animationDelay: '240ms' }}>
              <Link to="/contacts" className={btnPrimary}>Запиши пробен урок</Link>
              <a href="#prices" className={btnGhost}>Виж цените</a>
            </div>
          </div>
          {instrument}
        </div>
      </header>

      {/* What the lessons develop */}
      <section className="px-4 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${heading} text-center`}>{skillsTitle}</h2>
          <div className="mx-auto mt-10 grid max-w-md gap-5 sm:max-w-none sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {skills.map(({ mark, title, text }) => (
              <article key={title} className="rounded-2xl bg-white p-7 shadow-lg shadow-[#3f0008]/8">
                <div className="mb-7 flex h-3 items-center text-[#3f0008]" aria-hidden="true">{mark}</div>
                <h3 className="m-0 mb-3 font-display text-2xl font-medium text-[#3f0008]">{title}</h3>
                <p className="m-0 text-[15px] font-light leading-[1.75] text-[#3f0008]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher – the photo fills its half of the panel */}
      <section className="px-4 md:px-16">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-[#3f0008] shadow-xl shadow-[#3f0008]/20 md:grid-cols-[1fr_1.25fr]">
          <div className="relative aspect-4/5 md:aspect-auto">
            <img src={teacher.img} alt={teacher.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_20%]" />
          </div>
          <div className="px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
            <h2 className="m-0 font-display text-[clamp(1.875rem,3.6vw,2.75rem)] font-medium leading-[1.15] text-[#fff5e9]">
              Преподавател: {teacher.name}
            </h2>
            <p className="mt-6 max-w-xl text-[16px] font-light leading-[1.8] text-[#ffdfc0]/90">
              {teacher.about}
            </p>
            <dl className="mt-8 mb-0 max-w-xl border-t border-[#ffdfc0]/20">
              {teacher.facts.map(([k, v]) => (
                <div key={k} className="border-b border-[#ffdfc0]/20 py-4">
                  <dt className="text-[14px] text-[#ffdfc0]/65">{k}</dt>
                  <dd className="m-0 mt-1 text-[16px] text-[#ffdfc0]">{v}</dd>
                </div>
              ))}
            </dl>
            <Link to="/team" className={`${btnGhost} mt-8`}>Виж целия екип</Link>
          </div>
        </div>
      </section>

      {/* Prices – same cards as the Prices page */}
      <section id="prices" className="scroll-mt-4 px-4 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className={heading}>Цени на уроците</h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] font-light leading-[1.7] text-[#3f0008]">
            Уроците{name.slice('Уроци'.length)} са индивидуални. Започни с един урок или избери пакет за редовни занимания.
          </p>
          <div className="mx-auto mt-12 grid max-w-md gap-x-6 gap-y-8 text-left lg:max-w-none lg:grid-cols-3">
            {packages.map((p) => (
              <PriceCard key={p.id} {...p} heading="h3" />
            ))}
          </div>
          <Link to="/prices" className="mt-10 inline-block border-b border-[#3f0008] pb-1 text-[15px] font-medium text-[#3f0008] no-underline transition-colors duration-300 hover:border-[#7a1020] hover:text-[#7a1020]">
            Всички цени, включително групови
          </Link>
        </div>
      </section>

      <Faq items={courseFaq(name, teacher.name)} className="pb-16 md:pb-24" />

      {/* Call to action */}
      <section className="px-4 pb-14 md:px-16 md:pb-24">
        <div className="mx-auto max-w-6xl rounded-2xl bg-[#ffdfc0]/55 px-5 py-12 text-center md:py-16">
          <h2 className={heading}>Готов ли си за първия урок?</h2>
          <p className="mx-auto mt-5 mb-8 max-w-md text-[17px] font-light leading-[1.7] text-[#3f0008]">
            Пиши ни или се обади. Ще уточним ниво, възраст и удобен час за пробен урок.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contacts" className={btnDark}>Запиши пробен урок</Link>
            <a href={`tel:${PHONE}`} className={btnOutline}><FaPhoneAlt aria-hidden="true" /> 0893 641 786</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CoursePage
