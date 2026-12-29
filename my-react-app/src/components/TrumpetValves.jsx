import { useEffect, useRef, useState } from 'react'
import { FaPlay, FaStop } from 'react-icons/fa'
import { playTrumpet } from '../data/trumpetNote'

// Real valve fingerings. Each note sounds as it is named (as on a piano); a real B♭ trumpet, a
// transposing instrument, would sound a tone lower, which visitors hear as „out of tune“.
const NOTES = [
  { id: 'c4', name: 'До', freq: 261.63, valves: [] },
  { id: 'd4', name: 'Ре', freq: 293.66, valves: [1, 3] },
  { id: 'e4', name: 'Ми', freq: 329.63, valves: [1, 2] },
  { id: 'f4', name: 'Фа', freq: 349.23, valves: [1] },
  { id: 'g4', name: 'Сол', freq: 392.0, valves: [] },
  { id: 'a4', name: 'Ла', freq: 440.0, valves: [1, 2] },
  { id: 'b4', name: 'Си', freq: 493.88, valves: [2] },
  { id: 'c5', name: 'До²', freq: 523.25, valves: [] },
]

// A short fanfare: [note, start in beats, length in beats]
const BEAT = 0.2
const FANFARE = [
  ['g4', 0, 0.7], ['g4', 1, 0.7], ['g4', 2, 0.7], ['c5', 3, 2.6],
  ['g4', 6, 0.9], ['a4', 7, 0.9], ['b4', 8, 0.9], ['c5', 9, 1.8],
  ['e4', 11, 0.9], ['g4', 12, 0.9], ['c5', 13, 4],
].map(([id, at, length]) => ({ note: NOTES.find((n) => n.id === id), at: at * BEAT, length: length * BEAT }))

const VALVES = [{ n: 1, x: 150 }, { n: 2, x: 186 }, { n: 3, x: 222 }]

export default function TrumpetValves() {
  const [note, setNote] = useState(null)
  const [sounding, setSounding] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)
  const outRef = useRef(null)
  const timersRef = useRef([])

  const silence = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    outRef.current?.disconnect()
    outRef.current = null
    setPlaying(false)
    setSounding(false)
  }

  // Creates the audio on first use and returns a fresh output that silence() can cut off
  const open = () => {
    silence()
    const w = /** @type {any} */ (window)
    const Ctx = w.AudioContext || w.webkitAudioContext
    if (!Ctx) return null
    if (!audioRef.current) audioRef.current = new Ctx()
    const ctx = audioRef.current
    if (ctx.state === 'suspended') ctx.resume()
    outRef.current = ctx.createGain()
    outRef.current.connect(ctx.destination)
    return ctx
  }

  const later = (ms, fn) => timersRef.current.push(setTimeout(fn, ms))

  const press = (next) => {
    const ctx = open()
    setNote(next)
    setSounding(true)
    if (ctx) playTrumpet(ctx, next.freq, ctx.currentTime, 0.7, outRef.current)
    later(750, () => setSounding(false))
  }

  const fanfare = () => {
    const ctx = open()
    if (!ctx) return
    setPlaying(true)
    const start = ctx.currentTime + 0.05
    FANFARE.forEach(({ note: n, at, length }) => {
      playTrumpet(ctx, n.freq, start + at, length, outRef.current)
      later(at * 1000 + 50, () => { setNote(n); setSounding(true) })
      later((at + length) * 1000 + 50, () => setSounding(false))
    })
    const last = FANFARE[FANFARE.length - 1]
    later((last.at + last.length) * 1000 + 300, () => setPlaying(false))
  }

  useEffect(() => () => {
    timersRef.current.forEach(clearTimeout)
    audioRef.current?.close?.()
    audioRef.current = null
  }, [])

  const pressed = sounding && note ? note.valves : []
  const valveText = !note ? 'Натисни нота' : note.valves.length ? `клапани ${note.valves.join(' и ')}` : 'без клапани'

  return (
    <div className="mx-auto w-full max-w-110 select-none">
      <div className="text-center" aria-live="polite">
        <p className="m-0 h-10 font-display text-3xl text-[#ffdfc0]">{note?.name ?? ''}</p>
        <p className="m-0 text-[14px] text-[#ffdfc0]/70">{valveText}</p>
      </div>

      <svg viewBox="0 0 400 210" className="mt-3 block w-full" aria-hidden="true">
        <defs>
          <linearGradient id="trumpet-brass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0c37a" />
            <stop offset="0.5" stopColor="#c48c3f" />
            <stop offset="1" stopColor="#8a5a24" />
          </linearGradient>
        </defs>

        {/* valve stems and finger buttons; they drop when pressed */}
        {VALVES.map(({ n, x }) => (
          <g key={n} style={{ transform: `translateY(${pressed.includes(n) ? 18 : 0}px)` }} className="transition-transform duration-75 motion-reduce:transition-none">
            <rect x={x - 3} y="36" width="6" height="42" fill="#c48c3f" />
            <ellipse cx={x} cy="35" rx="14" ry="7" fill={pressed.includes(n) ? '#e8a54b' : '#fff5e9'} stroke="#c48c3f" strokeWidth="3" />
          </g>
        ))}

        {/* tubing: mouthpipe into the bell, and the loop underneath */}
        <path d="M24 98 H300" stroke="#c48c3f" strokeWidth="11" fill="none" />
        <path d="M96 98 C60 98 60 162 96 162 H286 C322 162 322 122 286 122 H120" stroke="url(#trumpet-brass)" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M258 91 C312 91 340 74 372 42 L372 154 C340 122 312 105 258 105 Z" fill="url(#trumpet-brass)" />
        <ellipse cx="372" cy="98" rx="8" ry="58" fill="#5c3a14" stroke="#f0c37a" strokeWidth="4" />
        {/* mouthpiece */}
        <path d="M6 84 Q20 98 6 112 L14 112 Q24 104 36 102 V94 Q24 92 14 84 Z" fill="url(#trumpet-brass)" />

        {/* valve casings, in front of the tubing */}
        {VALVES.map(({ n, x }) => (
          <g key={n}>
            <rect x={x - 13} y="78" width="26" height="104" rx="5" fill="url(#trumpet-brass)" stroke="#6b4519" strokeWidth="1.5" />
            <rect x={x - 15} y="74" width="30" height="9" rx="3" fill="#f0c37a" />
            <rect x={x - 15} y="179" width="30" height="9" rx="3" fill="#8a5a24" />
            <text x={x} y="204" textAnchor="middle" fill="#ffdfc0" fontSize="15">{n}</text>
          </g>
        ))}

        {/* sound leaving the bell */}
        {sounding && [0, 1].map((i) => (
          <path key={i} d={`M${384 + i * 8} ${68 - i * 8} Q${398 + i * 10} 98 ${384 + i * 8} ${128 + i * 8}`} fill="none" stroke="#ffdfc0" strokeOpacity={0.7 - i * 0.3} strokeWidth="2" strokeLinecap="round" />
        ))}
      </svg>

      <div role="group" aria-label="Ноти" className="mt-6 flex justify-center gap-1.5">
        {NOTES.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => press(n)}
            aria-pressed={n === note}
            className={`t-press aspect-square min-w-0 flex-1 cursor-pointer rounded-full border border-[#ffdfc0]/50 p-0 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0] ${
              n === note ? 'bg-[#ffdfc0] text-[#3f0008]' : 'bg-transparent text-[#ffdfc0] hover:bg-[#ffdfc0]/10'
            }`}
          >
            {n.name}
          </button>
        ))}
      </div>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={playing ? silence : fanfare}
          className="t-press inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#ffdfc0]/50 bg-transparent px-7 py-3.5 text-[15px] font-medium text-[#ffdfc0] hover:bg-[#ffdfc0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]"
        >
          {playing ? <FaStop aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {playing ? 'Спри' : 'Изсвири фанфара'}
        </button>
      </div>
    </div>
  )
}
