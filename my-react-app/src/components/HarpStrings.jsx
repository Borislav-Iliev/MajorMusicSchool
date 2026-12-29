import { useEffect, useRef, useState } from 'react'
import { pluckHarp } from '../data/harpNote'

const NAMES = ['До', 'Ре', 'Ми', 'Фа', 'Сол', 'Ла', 'Си']
const STEPS = [0, 2, 4, 5, 7, 9, 11]
const W = 320
const H = 380

const neck = (x) => 34 + 38 * Math.sin((Math.PI * (x - 30)) / 265) // the curved top
const board = (x) => 356 - (x - 46) * 1.06 // the slanting soundboard

// Three octaves of C major, the longest (lowest) string by the column
const STRINGS = Array.from({ length: 22 }, (_, i) => {
  const x = 52 + i * 11
  return {
    x,
    top: neck(x),
    bottom: board(x),
    name: NAMES[i % 7],
    freq: 130.81 * 2 ** ((Math.floor(i / 7) * 12 + STEPS[i % 7]) / 12),
    // Real harps colour the C strings red and the F strings dark, so the player can find their way
    color: i % 7 === 0 ? '#e0525f' : i % 7 === 3 ? '#7f93b8' : '#ffdfc0',
    width: 2.2 - i * 0.05,
  }
})

const straight = ({ x, top, bottom }) => `M${x} ${top} L${x} ${bottom}`
const NECK = `M26 ${neck(30) - 8} ` + Array.from({ length: 27 }, (_, i) => `L${30 + i * 10} ${(neck(30 + i * 10) - 6).toFixed(1)}`).join(' ')

/** A small harp: drag across the strings, tap one, or press the button for a glissando. */
export default function HarpStrings() {
  const [note, setNote] = useState('')
  const audioRef = useRef(null)
  const pathRefs = useRef([])
  const notesRef = useRef([]) // per string: when its vibration started
  const frameRef = useRef(0)
  const dragRef = useRef(null) // last x of the finger or mouse while dragging

  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current)
    audioRef.current?.close?.()
    audioRef.current = null
  }, [])

  const tick = (now) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let moving = false
    STRINGS.forEach((s, i) => {
      const note = notesRef.current[i]
      const path = pathRefs.current[i]
      if (!note || !path) return
      note.start ??= now + note.delay
      const t = (now - note.start) / 1000
      if (t > 1.4) {
        notesRef.current[i] = null
        path.setAttribute('d', straight(s))
        path.setAttribute('stroke', s.color)
        return
      }
      moving = true
      if (t < 0) return
      const amp = calm ? 0 : 5 * Math.exp(-t * 3) * Math.cos(t * 45)
      path.setAttribute('d', `M${s.x} ${s.top} Q${s.x + amp} ${(s.top + s.bottom) / 2} ${s.x} ${s.bottom}`)
      path.setAttribute('stroke', '#e8a54b')
    })
    frameRef.current = moving ? requestAnimationFrame(tick) : 0
  }

  const pluck = (i, delay = 0) => {
    const w = /** @type {any} */ (window)
    const Ctx = w.AudioContext || w.webkitAudioContext
    if (Ctx) {
      if (!audioRef.current) audioRef.current = new Ctx()
      const ctx = audioRef.current
      if (ctx.state === 'suspended') ctx.resume()
      pluckHarp(ctx, STRINGS[i].freq, ctx.currentTime + delay)
    }
    notesRef.current[i] = { delay: delay * 1000 }
    if (!frameRef.current) frameRef.current = requestAnimationFrame(tick)
  }

  const position = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    return ((e.clientX - box.left) / box.width) * W
  }
  const down = (e) => {
    const x = position(e)
    dragRef.current = x
    const nearest = Math.round((x - 52) / 11)
    if (STRINGS[nearest]) {
      pluck(nearest)
      setNote(STRINGS[nearest].name)
    }
  }
  const move = (e) => {
    if (dragRef.current === null) return
    const x = position(e)
    const [from, to] = [dragRef.current, x]
    STRINGS.forEach((s, i) => {
      // every string the pointer passed over since the last event
      if ((s.x > from && s.x <= to) || (s.x < from && s.x >= to)) {
        pluck(i)
        setNote(s.name)
      }
    })
    dragRef.current = x
  }
  const lift = () => { dragRef.current = null }

  const glissando = () => {
    setNote('Глисандо')
    STRINGS.forEach((_, i) => pluck(i, i * 0.065))
  }

  return (
    <div className="mx-auto w-full max-w-90 select-none">
      <p className="m-0 h-10 text-center font-display text-3xl text-[#ffdfc0]" aria-live="polite">{note}</p>

      {/* pan-y: swiping up or down still scrolls the page on a phone */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 block w-full cursor-pointer touch-pan-y overflow-visible"
        role="img"
        aria-label="Арфа – плъзни по струните, за да свириш"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={lift}
        onPointerLeave={lift}
        onPointerCancel={lift}
      >
        <defs>
          <linearGradient id="harp-wood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e2b266" />
            <stop offset="1" stopColor="#8a5a24" />
          </linearGradient>
        </defs>
        {STRINGS.map((s, i) => (
          <path key={s.x} ref={(el) => { pathRefs.current[i] = el }} d={straight(s)} stroke={s.color} strokeWidth={s.width} fill="none" />
        ))}
        {/* column, neck and soundboard */}
        <rect x="20" y="22" width="14" height="350" rx="7" fill="url(#harp-wood)" />
        <path d={NECK} stroke="url(#harp-wood)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M26 372 L60 372 L298 ${board(290) + 6} L286 ${board(290) - 8} L30 352 Z`} fill="url(#harp-wood)" stroke="url(#harp-wood)" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="27" cy="22" r="11" fill="url(#harp-wood)" />
      </svg>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={glissando}
          className="t-press cursor-pointer rounded-full border border-[#ffdfc0]/50 bg-transparent px-7 py-3.5 text-[15px] font-medium text-[#ffdfc0] hover:bg-[#ffdfc0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]"
        >
          Изсвири глисандо
        </button>
      </div>
      <p className="mt-4 mb-0 text-center text-[15px] text-[#ffdfc0]/75">Или плъзни по струните.</p>
    </div>
  )
}
