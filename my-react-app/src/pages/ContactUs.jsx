import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { FaInstagram, FaFacebookF, FaTiktok, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaUser, FaPaperPlane } from 'react-icons/fa'
import Navbar from '../components/Navbar'
import Seo from '../components/Seo'
import Footer from '../components/Footer'

const SERVICE_ID = 'service_waopbve'
const TEMPLATE_ID = 'template_llnk4f7'
const PUBLIC_KEY = 'ami9Z-8NS63Y7aPAJ'

const EMAIL = 'majormusicschool03@gmail.com'
const PHONES = [
    { label: '0893 641 786', href: 'tel:+359893641786' },
    { label: '0893 632 193', href: 'tel:+359893632193' },
]
const MAP_LINK = 'https://www.google.com/maps/dir/?api=1&destination=Major+Music+School+%D0%9F%D0%BB%D0%BE%D0%B2%D0%B4%D0%B8%D0%B2'
const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2958.42804285809!2d24.73397647617978!3d42.141126248905096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14acd1bed8af63b9%3A0x3b30220afa5d4548!2sMajor%20Music%20School!5e0!3m2!1sbg!2sbg!4v1782935316731!5m2!1sbg!2sbg'

const heading = 'm-0 font-display font-medium leading-[1.12] text-[#3f0008] text-[clamp(1.75rem,3.5vw,2.75rem)]'
const button =
    't-press flex cursor-pointer justify-center rounded-full border-none bg-[#3f0008] px-8 py-3.5 text-[15px] font-medium text-[#ffdfc0] no-underline ' +
    'hover:bg-[#5a0d18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f0008] sm:inline-flex'
const cardLink =
    'rounded-sm text-[#ffdfc0] no-underline transition-colors duration-200 hover:text-white ' +
    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]'

const socials = [
    { href: 'https://www.instagram.com/majormusicschool/', icon: <FaInstagram />, label: 'Instagram' },
    { href: 'https://www.facebook.com/profile.php?id=61577444978726', icon: <FaFacebookF />, label: 'Facebook' },
    { href: 'https://www.tiktok.com/@major.music.schoo', icon: <FaTiktok />, label: 'TikTok' },
]

// Soft filled fields that turn white with a wine outline when focused.
const inputClass =
    'peer block w-full rounded-xl border border-[#3f0008]/10 bg-[#fbf1e6] py-3.5 pr-4 font-[inherit] text-[16px] text-[#3f0008] placeholder:text-[#3f0008]/45 ' +
    'outline-none transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#3f0008]/30 ' +
    'focus:border-[#3f0008] focus:bg-white focus:shadow-[0_0_0_4px_rgb(63_0_8/0.1)]'
const labelClass = 'mb-2 block text-[14px] font-medium text-[#3f0008]'
const fieldIcon = 'pointer-events-none absolute left-4 text-[14px] text-[#3f0008]/45 transition-colors duration-200 peer-focus:text-[#3f0008]'
const panelRow = 'flex items-center gap-4 text-[15px] text-[#ffdfc0]'
const panelLink =
    'rounded-sm text-[#ffdfc0] no-underline transition-colors duration-200 hover:text-white ' +
    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]'
const panelIcon = 'flex size-10 shrink-0 items-center justify-center rounded-full bg-[#ffdfc0]/10 text-[14px]'

function Field({ label, icon, ...props }) {
    return (
        <div>
            <label htmlFor={props.name} className={labelClass}>{label}</label>
            <div className="relative flex items-center">
                <input id={props.name} className={`${inputClass} pl-11`} {...props} />
                <span className={fieldIcon} aria-hidden="true">{icon}</span>
            </div>
        </div>
    )
}

function ContactUs() {
    const [form, setForm] = useState({ email: '', phone: '', name: '', message: '' })
    const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'
    const formRef = useRef(null)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setStatus('sending')
        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
            .then(() => {
                setStatus('success')
                setForm({ email: '', phone: '', name: '', message: '' })
            })
            .catch(() => setStatus('error'))
    }

    return (
        <div className="overflow-x-hidden bg-[#fff5e9]">
            <Seo title="Контакти" description="Свържете се с Major Music School – ул. Захари Стоянов №69, Пловдив. Телефон, имейл и форма за запитване за пробен урок." />

            <Navbar />

            {/* Header – the details sit on the school's own business card */}
            <header className="px-5 py-12 md:px-16 md:py-20">
                <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                    <div>
                        <h1 className="hero-rise m-0 font-display text-[clamp(3rem,7vw,5.5rem)] font-medium leading-none text-[#3f0008]">
                            Контакти
                        </h1>
                        <p className="hero-rise mt-6 mb-8 max-w-md text-[17px] font-light leading-[1.7] text-[#3f0008]" style={{ animationDelay: '120ms' }}>
                            Имате въпроси или искате да запишете пробен урок? Обадете се или ни пишете.
                        </p>
                        <div className="hero-rise" style={{ animationDelay: '200ms' }}>
                            <a href="#message" className={button}>Напишете съобщение</a>
                        </div>
                    </div>

                    <div className="hero-rise" style={{ animationDelay: '240ms' }}>
                        <div className="rounded-lg bg-[#3f0008] px-6 py-9 text-center shadow-2xl shadow-[#3f0008]/35 transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-12 sm:py-12 lg:rotate-2 lg:hover:rotate-0">
                            <p className="m-0 font-display text-[clamp(2.75rem,8vw,4.5rem)] font-semibold leading-none tracking-[0.08em] text-[#ffdfc0]">
                                MAJOR
                            </p>
                            <p className="mt-2 mb-0 font-display text-[15px] tracking-[0.25em] text-[#ffdfc0]/85">Music School</p>

                            <ul className="mt-8 mb-0 flex list-none flex-col items-center gap-y-3 border-t border-[#ffdfc0]/30 p-0 pt-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10">
                                {PHONES.map(({ label, href }) => (
                                    <li key={href}>
                                        <a href={href} className={`${cardLink} inline-block py-1 font-display text-[clamp(1.6rem,3vw,2rem)] whitespace-nowrap lining-nums`}>
                                            {label}
                                        </a>
                                    </li>
                                ))}
                                <li className="w-full min-w-0">
                                    <a href={`mailto:${EMAIL}`} className={`${cardLink} inline-block py-1 text-[15px] wrap-anywhere sm:text-[17px]`}>
                                        {/* If it has to wrap, wrap before the @ */}
                                        {EMAIL.split('@')[0]}<wbr />@{EMAIL.split('@')[1]}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </header>

            {/* Message – form on the left, direct contacts on the right, joined in one panel */}
            <section id="message" className="bg-[#ffdfc0]/55 px-4 py-10 md:px-16 md:py-24">
                <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-[#3f0008]/15 lg:grid-cols-[1.55fr_1fr]">
                    <div className="px-5 py-9 sm:px-10 sm:py-12 lg:px-14">
                        <h2 className={heading}>Изпратете съобщение</h2>
                        <p className="mt-3 mb-8 text-[16px] font-light leading-[1.7] text-[#3f0008]">
                            Отговаряме в рамките на 24 часа.
                        </p>

                        {/* The `name` attributes feed the EmailJS template */}
                        <form ref={formRef} className="flex flex-col gap-5" onSubmit={handleSubmit}>
                            <Field label="Вашето име" icon={<FaUser />} type="text" name="name" autoComplete="name" required
                                placeholder="Име и фамилия" value={form.name} onChange={handleChange} />
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field label="Имейл" icon={<FaEnvelope />} type="email" name="email" autoComplete="email" required
                                    placeholder="ime@example.com" value={form.email} onChange={handleChange} />
                                <Field label="Телефон (по желание)" icon={<FaPhoneAlt />} type="tel" name="phone" autoComplete="tel"
                                    placeholder="0888 123 456" value={form.phone} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="message-text" className={labelClass}>Съобщение</label>
                                <textarea id="message-text" name="message" rows={5} required
                                    placeholder="Какъв инструмент ви интересува и за кого е урокът?"
                                    value={form.message} onChange={handleChange} className={`${inputClass} resize-y pl-4`}
                                />
                            </div>

                            <button type="submit" disabled={status === 'sending'} className={`${button} mt-2 items-center gap-3 disabled:cursor-wait disabled:opacity-60 sm:flex`}>
                                <FaPaperPlane className="text-[14px]" aria-hidden="true" />
                                {status === 'sending' ? 'Изпраща се…' : 'Изпрати съобщение'}
                            </button>

                            {/* Always mounted, so screen readers announce the result */}
                            <div role="status" className="empty:-mt-5">
                                {status === 'success' && (
                                    <p className="m-0 rounded-xl bg-[#e8f0e0] px-4 py-3 text-[15px] text-[#2c4a1e]">
                                        Съобщението е изпратено. Ще се свържем с вас скоро.
                                    </p>
                                )}
                                {status === 'error' && (
                                    <p className="m-0 rounded-xl bg-[#f8e0dc] px-4 py-3 text-[15px] text-[#8a1c10]">
                                        Съобщението не беше изпратено. Опитайте отново или ни се обадете на <span className="whitespace-nowrap">{PHONES[0].label}</span>.
                                    </p>
                                )}
                            </div>
                        </form>
                    </div>

                    <aside className="flex flex-col justify-between gap-10 bg-[#3f0008] px-6 py-10 sm:px-10 sm:py-12">
                        <div>
                            <h2 className="m-0 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-[1.15] text-[#ffdfc0]">
                                Свържете се с нас
                            </h2>
                            <p className="mt-4 mb-9 text-[16px] font-light leading-[1.7] text-[#ffdfc0]/85">
                                Предпочитате да поговорим? Обадете се или ни посетете.
                            </p>
                            <ul className="m-0 flex list-none flex-col gap-5 p-0">
                                {PHONES.map(({ label, href }) => (
                                    <li key={href} className={panelRow}>
                                        <span className={panelIcon} aria-hidden="true"><FaPhoneAlt /></span>
                                        <a href={href} className={`${panelLink} py-2`}>{label}</a>
                                    </li>
                                ))}
                                <li className={panelRow}>
                                    <span className={panelIcon} aria-hidden="true"><FaEnvelope /></span>
                                    <a href={`mailto:${EMAIL}`} className={`${panelLink} min-w-0 py-2 wrap-anywhere`}>
                                        {EMAIL.split('@')[0]}<wbr />@{EMAIL.split('@')[1]}
                                    </a>
                                </li>
                                <li className={panelRow}>
                                    <span className={panelIcon} aria-hidden="true"><FaMapMarkerAlt /></span>
                                    <address className="leading-[1.6] not-italic">ул. „Захари Стоянов“ №69, Пловдив</address>
                                </li>
                            </ul>
                        </div>

                        <div className="border-t border-[#ffdfc0]/25 pt-7">
                            <p className="m-0 mb-4 text-[15px] text-[#ffdfc0]/85">Последвайте ни</p>
                            <ul className="m-0 flex list-none gap-3 p-0">
                                {socials.map(({ href, icon, label }) => (
                                    <li key={label}>
                                        <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
                                            className="flex size-11 items-center justify-center rounded-full border border-[#ffdfc0]/40 text-lg text-[#ffdfc0] no-underline transition-colors duration-300 hover:bg-[#ffdfc0] hover:text-[#3f0008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]">
                                            {icon}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>

            {/* Map – framed panel, same width as the form above */}
            <section className="px-4 py-10 md:px-16 md:py-20">
                <div className="mx-auto max-w-6xl rounded-3xl bg-white p-3 shadow-2xl shadow-[#3f0008]/15">
                    <div className="flex flex-col gap-5 px-3 pt-4 pb-6 md:flex-row md:items-center md:justify-between md:px-7 md:pt-5 md:pb-7">
                        <div className="flex items-start gap-4">
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#3f0008] text-[#ffdfc0]" aria-hidden="true">
                                <FaMapMarkerAlt />
                            </span>
                            <div>
                                <h2 className="m-0 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium leading-[1.15] text-[#3f0008]">
                                    Намерете ни
                                </h2>
                                <address className="mt-1.5 text-[16px] font-light leading-[1.6] text-[#3f0008] not-italic">
                                    ул. „Захари Стоянов“ №69, Пловдив
                                </address>
                            </div>
                        </div>
                        <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className={`${button} shrink-0 text-center max-sm:px-4`}>
                            Упътване с Google Maps
                        </a>
                    </div>
                    <iframe
                        src={MAP_EMBED}
                        title="Карта с местоположението на Major Music School"
                        className="block h-80 w-full rounded-2xl border-0 sm:h-96 lg:h-112"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                    />
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default ContactUs
