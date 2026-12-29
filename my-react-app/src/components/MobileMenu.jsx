import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const CLOSE_MS = 320
const noUpdates = () => () => {}

/** The three bars that fold into a cross. */
function Bars({ cross }) {
  const bar = 'block h-[1.5px] w-6 rounded-full bg-current transition duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none'
  return (
    <>
      <span className={`${bar} ${cross ? 'translate-y-[6.5px] rotate-45' : ''}`} />
      <span className={`${bar} ${cross ? 'scale-x-0 opacity-0' : ''}`} />
      <span className={`${bar} ${cross ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
    </>
  )
}

/** Menu button and slide-in panel for small screens. `className` says from which width it is hidden. */
export default function MobileMenu({ items, className = 'md:hidden' }) {
  const [open, setOpen] = useState(false)
  const [spot, setSpot] = useState({ top: 0, left: 0 }) // where the menu button sits on screen
  const triggerRef = useRef(null)
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const timerRef = useRef(0)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  // false in the prebuilt HTML, where there is no document.body to put the panel in
  const inBrowser = useSyncExternalStore(noUpdates, () => true, () => false)

  const show = () => {
    const { top, left } = triggerRef.current.getBoundingClientRect()
    setSpot({ top, left })
    setOpen(true)
  }
  const hide = () => {
    setOpen(false)
    triggerRef.current.focus({ preventScroll: true })
  }

  // Let the menu slide away first, then change the page
  const go = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    hide()
    if (href === pathname) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => navigate(href), calm ? 0 : CLOSE_MS)
  }

  useEffect(() => () => clearTimeout(timerRef.current), [])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.style.setProperty('overflow', 'hidden') // the page stays put behind the menu
    closeRef.current.focus({ preventScroll: true })
    const width = window.innerWidth
    const onResize = () => { if (window.innerWidth !== width) setOpen(false) } // e.g. the phone is turned
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current.focus({ preventScroll: true })
        return
      }
      if (e.key !== 'Tab') return
      // keep keyboard focus inside the open menu
      const stops = [closeRef.current, ...panelRef.current.querySelectorAll('a')]
      const next = (stops.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1) + stops.length) % stops.length
      e.preventDefault()
      stops[next].focus()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      root.style.removeProperty('overflow')
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const button = 'flex size-10 cursor-pointer flex-col items-center justify-center gap-[5px] border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-current'

  return (
    <>
      <button ref={triggerRef} type="button" onClick={show} aria-label="Меню" aria-expanded={open}
        className={`${button} ${className} text-[#ffdfc0] ${open ? 'opacity-0' : ''}`}>
        <Bars cross={false} />
      </button>

      {inBrowser && createPortal(
        <div className={className} role="dialog" aria-modal="true" aria-label="Меню" inert={!open}>
          <div onClick={hide} aria-hidden="true"
            className={`fixed inset-0 z-40 bg-[#120002]/60 transition-opacity motion-reduce:transition-none ${open ? 'opacity-100 duration-500' : 'pointer-events-none opacity-0 duration-300'}`} />

          <div ref={panelRef}
            className={`fixed inset-y-0 right-0 z-40 flex w-[70vw] max-w-75 flex-col items-end overflow-y-auto bg-[#ffdfc0] px-10 pt-24 pb-10 ease-[cubic-bezier(0.32,0.72,0,1)] [transition-property:translate,visibility] motion-reduce:transition-none short:pt-16 short:pb-4 ${
              open ? 'visible translate-x-0 shadow-2xl shadow-black/40 duration-500' : 'invisible translate-x-full duration-320'
            }`}>
            {items.map(({ label, href }, i) => (
              <Link key={label} to={href} onClick={(e) => go(e, href)} aria-current={pathname === href ? 'page' : undefined}
                style={{ transitionDelay: open ? `${110 + i * 45}ms` : '0ms' }}
                className={`py-2 text-right font-display text-2xl font-medium no-underline transition duration-400 ease-out motion-reduce:transition-none short:py-1 short:text-xl ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                } ${pathname === href ? 'text-[#7a1020]' : 'text-[#3f0008]'}`}>
                {label}
              </Link>
            ))}
          </div>

          {/* Sits exactly over the menu button, so the bars seem to fold into a cross in place */}
          <button ref={closeRef} type="button" onClick={hide} aria-label="Затвори менюто" style={spot}
            className={`${button} fixed z-50 transition-[color,opacity] duration-300 ${open ? 'text-[#3f0008] opacity-100' : 'pointer-events-none text-[#ffdfc0] opacity-0'}`}>
            <Bars cross={open} />
          </button>
        </div>,
        document.body,
      )}
    </>
  )
}
