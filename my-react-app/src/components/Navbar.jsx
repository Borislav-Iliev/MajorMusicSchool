import { Link } from 'react-router-dom'
import MobileMenu from './MobileMenu'

const navLink =
    'relative pb-[3px] text-[15px] text-[#ffdfc0] no-underline ' +
    'after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-px after:bg-[#ffdfc0] ' +
    'after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0'

const navItems = [
    { label: 'За нас', href: '/about-us' },
    { label: 'Цени', href: '/prices' },
    { label: 'Събития', href: '/events' },
    { label: 'Екип', href: '/team' },
    { label: 'Контакти', href: '/contacts' },
]

function Navbar({ transparent = false }) {
    return (
        <>
            {/* ══ NAV ══ */}
            <div className={transparent ? 'absolute top-0 inset-x-0 z-10' : 'bg-[#3f0008]'}>
                <nav className={`flex items-center justify-between px-6 md:px-16 py-5 border-b ${transparent ? 'border-white/12' : 'border-[#ffdfc0]/10'}`}>
                    <Link to="/" className="flex flex-col leading-tight items-center no-underline">
                        <span className="font-display text-4xl font-bold tracking-[4px] text-[#ffdfc0]">MAJOR</span>
                        <span className="font-display text-[12px] font-medium tracking-[3px] text-[#ffdfc0]/80">Music School</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-7">
                        {navItems.map(({ label, href }) => (
                            <Link key={label} to={href} className={navLink}>{label}</Link>
                        ))}
                    </div>
                    <MobileMenu items={navItems} />
                </nav>
            </div>
        </>
    )
}

export default Navbar
