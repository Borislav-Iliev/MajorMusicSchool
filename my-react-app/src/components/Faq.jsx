import { useId, useState } from 'react'
import { FaPhoneAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const photo = 'https://res.cloudinary.com/s4o4wqaq/image/upload/f_auto,q_auto/w_900/v1788891548/IMG_2418.jpg'

const contact =
  't-press inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 text-[15px] font-medium whitespace-nowrap no-underline ' +
  'transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]'

/** Common questions, readable by people and, through the structured data, by answer engines. */
export default function Faq({ items, className = '' }) {
  const [open, setOpen] = useState(0) // one answer at a time; the first starts open
  const id = useId()

  return (
    <section className={`px-4 md:px-16 ${className}`}>
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      })}</script>

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-[#3f0008] text-center shadow-xl shadow-[#3f0008]/20 lg:text-left">
          {/* Takes up whatever height the questions leave; left out on phones so they come sooner */}
          <div className="relative hidden sm:block sm:aspect-2/1 lg:aspect-auto lg:min-h-72 lg:flex-1">
            <img src={photo} alt="Ръка подава визитна картичка на Major Music School" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_52%]" />
            {/* the photo melts into the wine below it */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#3f0008] to-transparent" />
          </div>
          <div className="px-6 py-10 sm:px-10 sm:pt-4">
            <h2 className="m-0 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.14] text-balance text-[#fff5e9]">
              Често задавани въпроси
            </h2>
            <p className="mx-auto mt-5 mb-8 max-w-sm text-[16px] font-light leading-[1.8] text-[#ffdfc0] lg:mx-0">
              Не намирате отговора, който търсите? Обадете се или ни пишете.
            </p>
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link to="/contacts" className={`${contact} bg-[#ffdfc0] text-[#3f0008] hover:bg-white`}>Пишете ни</Link>
              <a href="tel:+359893632193" className={`${contact} border border-[#ffdfc0]/50 text-[#ffdfc0] hover:bg-[#ffdfc0]/10`}>
                <FaPhoneAlt aria-hidden="true" /> 0893 632 193
              </a>
            </div>
          </div>
        </div>

        <div className="self-start overflow-hidden rounded-2xl bg-white shadow-lg shadow-[#3f0008]/8">
          {items.map(({ q, a }, i) => {
            const isOpen = open === i
            return (
              <div key={q} className={`border-b border-[#3f0008]/10 transition-colors duration-300 last:border-b-0 ${isOpen ? 'bg-[#ffdfc0]/30' : ''}`}>
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent px-5 py-5 text-left font-[inherit] text-[#3f0008] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3f0008] sm:px-8 sm:py-6"
                >
                    <span className="text-[16px] font-medium leading-snug sm:text-[17px]">{q}</span>
                    {/* a plus whose upright bar turns flat to make a minus */}
                    <span aria-hidden="true" className={`relative size-9 shrink-0 rounded-full border transition-colors duration-300 ${isOpen ? 'border-[#3f0008] bg-[#3f0008] text-[#ffdfc0]' : 'border-[#3f0008]/25 group-hover:border-[#3f0008]'}`}>
                      <span className="absolute top-1/2 left-1/2 h-[1.5px] w-3.5 -translate-1/2 bg-current" />
                      <span className={`absolute top-1/2 left-1/2 h-[1.5px] w-3.5 -translate-1/2 bg-current transition-[rotate] duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-0' : 'rotate-90'}`} />
                    </span>
                  </button>
                </h3>
                {/* a grid row growing from 0fr to 1fr slides open to whatever height the answer needs */}
                <div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="m-0 max-w-2xl px-5 pb-6 text-[16px] font-light leading-[1.8] text-[#3f0008] sm:px-8 sm:pr-20">{a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
