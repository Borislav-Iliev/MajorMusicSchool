import { useEffect, useRef, useState } from 'react'
import { createGuitarBody, pluckString } from '../data/guitarNote'

// Low E to high E
const STRINGS = [
  { name: 'Ми (ниска)', freq: 82.41, width: 3.8 },
  { name: 'Ла', freq: 110.0, width: 3.2 },
  { name: 'Ре', freq: 146.83, width: 2.6 },
  { name: 'Сол', freq: 196.0, width: 2.1 },
  { name: 'Си', freq: 246.94, width: 1.6 },
  { name: 'Ми (висока)', freq: 329.63, width: 1.2 },
]

// The fret pressed on each string: 0 = open string, null = not played
const CHORDS = [
  { id: 'Em', name: 'Ми минор', frets: [0, 2, 2, 0, 0, 0] },
  { id: 'Am', name: 'Ла минор', frets: [null, 0, 2, 2, 1, 0] },
  { id: 'C', name: 'До мажор', frets: [null, 3, 2, 0, 1, 0] },
  { id: 'G', name: 'Сол мажор', frets: [3, 2, 0, 0, 0, 3] },
  { id: 'D', name: 'Ре мажор', frets: [null, null, 0, 2, 3, 2] },
]

const W = 320
const TOP = 40 // the nut
const FRET = 82
const BOTTOM = TOP + FRET * 4
const H = BOTTOM + 8
const x = (i) => 40 + i * 48

/** A chord diagram you can play: pick a chord to see the fingering and hear it strummed. */
export default function ChordDiagram() {
  const [chord, setChord] = useState(CHORDS[0])
  const audioRef = useRef(null)
  const bodyRef = useRef(null)
  const ringingRef = useRef([]) // per string: the note still sounding
  const pathRefs = useRef([])
  const startedRef = useRef([])
  const frameRef = useRef(0)

  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current)
    audioRef.current?.close?.()
    audioRef.current = null
  }, [])

  const tick = (now) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let moving = false
    pathRefs.current.forEach((path, i) => {
      const note = startedRef.current[i]
      if (!note) return
      note.start ??= now + note.delay
      const { start } = note
      const t = Math.max(0, (now - start) / 1000)
      const done = now > start && t > 1.6
      const amp = calm || now < start || done ? 0 : 9 * Math.exp(-t * 2.6) * Math.cos(t * 40)
      path.setAttribute('d', `M${x(i)} ${TOP} Q${x(i) + amp} ${(TOP + BOTTOM) / 2} ${x(i)} ${BOTTOM}`)
      path.setAttribute('stroke', now >= start && !done ? '#e8a54b' : '#ffdfc0')
      if (done) startedRef.current[i] = null
      else moving = true
    })
    frameRef.current = moving ? requestAnimationFrame(tick) : 0
  }

  // `delay` spreads the strings out into a strum
  const pluck = (i, fret, delay = 0) => {
    const w = /** @type {any} */ (window)
    const Ctx = w.AudioContext || w.webkitAudioContext
    if (Ctx) {
      if (!audioRef.current) {
        audioRef.current = new Ctx()
        bodyRef.current = createGuitarBody(audioRef.current)
      }
      const ctx = audioRef.current
      if (ctx.state === 'suspended') ctx.resume()
      const at = ctx.currentTime + delay
      ringingRef.current[i]?.stop(at) // a string can only sound one note at a time
      ringingRef.current[i] = pluckString(ctx, bodyRef.current, STRINGS[i].freq * 2 ** (fret / 12), at)
    }
    startedRef.current[i] = { delay: delay * 1000 } // the first frame turns this into a start time
    if (!frameRef.current) frameRef.current = requestAnimationFrame(tick)
  }

  const strum = (next) => {
    setChord(next)
    ringingRef.current.forEach((source) => source?.stop())
    ringingRef.current = []
    let order = 0
    next.frets.forEach((fret, i) => {
      if (fret !== null) pluck(i, fret, order++ * 0.028)
    })
  }

  return (
    <div className="mx-auto w-full max-w-90">
      <p className="m-0 text-center font-display text-4xl text-[#ffdfc0]" aria-live="polite">{chord.name}</p>

      <div className="relative mt-4" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <rect x="24" y={TOP} width="272" height={BOTTOM - TOP} rx="4" fill="#1d0305" />
          <rect x="24" y={TOP - 4} width="272" height="8" rx="4" fill="#fff5e9" />
          {[1, 2, 3, 4].map((n) => (
            <line key={n} x1="24" x2="296" y1={TOP + n * FRET} y2={TOP + n * FRET} stroke="#ffdfc0" strokeOpacity="0.3" strokeWidth="3" />
          ))}
          {STRINGS.map(({ width }, i) => (
            <path
              key={i}
              ref={(el) => { pathRefs.current[i] = el }}
              d={`M${x(i)} ${TOP} L${x(i)} ${BOTTOM}`}
              stroke="#ffdfc0"
              strokeWidth={width}
              strokeLinecap="round"
              fill="none"
            />
          ))}
          {chord.frets.map((fret, i) => {
            // Above the nut: a ring for an open string, a cross for one that stays silent
            if (fret === null) return <path key={i} d={`M${x(i) - 6} 11 l12 12 m0 -12 l-12 12`} stroke="#ffdfc0" strokeOpacity="0.6" strokeWidth="2" />
            if (fret === 0) return <circle key={i} cx={x(i)} cy="17" r="7" fill="none" stroke="#ffdfc0" strokeWidth="2" />
            return <circle key={i} cx={x(i)} cy={TOP + (fret - 0.5) * FRET} r="16" fill="#ffdfc0" />
          })}
        </svg>
        <div className="absolute inset-y-0 right-[5%] left-[5%] flex">
          {STRINGS.map(({ name }, i) => (
            <button
              key={i}
              type="button"
              disabled={chord.frets[i] === null}
              onClick={() => pluck(i, chord.frets[i])}
              aria-label={`Струна ${name} – чуй тона`}
              className="flex-1 cursor-pointer border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white disabled:cursor-default"
            />
          ))}
        </div>
      </div>

      <div role="group" aria-label="Акорди" className="mt-5 flex justify-center gap-2">
        {CHORDS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => strum(c)}
            aria-pressed={c.id === chord.id}
            aria-label={c.name}
            className={`t-press size-12 cursor-pointer rounded-full border border-[#ffdfc0]/50 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0] ${
              c.id === chord.id ? 'bg-[#ffdfc0] text-[#3f0008]' : 'bg-transparent text-[#ffdfc0] hover:bg-[#ffdfc0]/10'
            }`}
          >
            {c.id}
          </button>
        ))}
      </div>
      <p className="mt-5 mb-0 text-center text-[15px] text-[#ffdfc0]/75">Избери акорд и чуй как звучи.</p>
    </div>
  )
}
