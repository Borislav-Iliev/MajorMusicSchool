import { FaCheck } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const button =
    't-press block rounded-full px-7 py-3.5 text-center text-[15px] font-medium no-underline ' +
    'focus-visible:outline-2 focus-visible:outline-offset-4'
function PriceCard({ title, monthlyPrice, lessonPrice, duration, priceUnit, subtitle, currency = '€', priceNote, features, featured, badge, heading: Heading = 'h2' }) {
    const amount = monthlyPrice || lessonPrice
    // What the amount buys: "/ месец" for monthly prices, "/ урок" for single ones, nothing for a fixed fee
    const unit = monthlyPrice ? (priceUnit === '' ? null : priceUnit ?? 'месец') : duration
    const soft = featured ? 'text-[#ffdfc0]/80' : 'text-[#3f0008]/75'
    const strong = featured ? 'text-[#ffdfc0]' : 'text-[#3f0008]'
    const rule = featured ? 'border-[#ffdfc0]/25' : 'border-[#3f0008]/12'

    return (
        // Subgrid keeps the titles, prices, lists and buttons of neighbouring cards on the same lines
        <article
            className={`relative row-span-4 grid grid-rows-subgrid gap-0 rounded-2xl p-7 transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#3f0008]/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8 ${
                featured ? 'bg-[#3f0008] shadow-xl shadow-[#3f0008]/25' : 'bg-white shadow-lg shadow-[#3f0008]/8'
            }`}
        >
            {badge && (
                <span className="absolute -top-3.5 left-7 rounded-full bg-[#ffdfc0] px-4 py-1 text-[13px] font-medium whitespace-nowrap text-[#3f0008] md:left-8">
                    {badge}
                </span>
            )}

            <div>
                <Heading className={`m-0 font-display text-[1.5rem] font-medium leading-tight ${strong}`}>{title}</Heading>
                {(subtitle || (amount && priceNote)) && (
                    <p className={`mt-3 mb-0 text-[14px] font-light leading-[1.7] ${soft}`}>{subtitle || priceNote}</p>
                )}
            </div>

            <div className={`mt-6 self-end border-b pb-6 ${rule}`}>
                {amount ? (
                    <p className={`m-0 flex flex-wrap items-baseline gap-x-2 ${strong}`}>
                        <span className="font-display text-[3.5rem] font-medium leading-none lining-nums">
                            {amount}&thinsp;{currency}
                        </span>
                        {unit && <span className={`text-[15px] ${soft}`}>/ {unit}</span>}
                    </p>
                ) : (
                    <p className={`m-0 font-display text-[1.75rem] leading-tight ${strong}`}>
                        {priceNote || 'Очаквайте информация за цена'}
                    </p>
                )}
            </div>

            <ul className="m-0 flex list-none flex-col gap-3 self-start p-0 py-6">
                {features.map((feature) => (
                    <li key={feature} className={`flex items-start gap-3 text-[15px] font-light leading-[1.6] ${strong}`}>
                        <FaCheck className={`mt-1.5 shrink-0 text-[11px] ${featured ? 'text-[#ffdfc0]/70' : 'text-[#7a1020]'}`} aria-hidden="true" />
                        {feature}
                    </li>
                ))}
            </ul>

            <Link
                to="/contacts"
                className={featured
                    ? `${button} self-end bg-[#ffdfc0] text-[#3f0008] hover:bg-white focus-visible:outline-[#ffdfc0]`
                    : `${button} self-end border border-[#3f0008]/40 text-[#3f0008] hover:bg-[#3f0008] hover:text-[#ffdfc0] focus-visible:outline-[#3f0008]`}
            >
                Запиши се
            </Link>
        </article>
    )
}

export default PriceCard
