import { useEffect, useRef, useState } from 'react'
import { blowSax } from '../data/saxNote'

// Written notes and the pearl keys closed for each (1–3 left hand, 4–6 right hand).
// Each note sounds as it is named (as on a piano). A real alto saxophone, a transposing instrument,
// would sound lower than these written names, which visitors hear as „out of tune“.
const NOTES = [
  { name: 'Ре', freq: 293.66, closed: [1, 2, 3, 4, 5, 6] },
  { name: 'Ми', freq: 329.63, closed: [1, 2, 3, 4, 5] },
  { name: 'Фа', freq: 349.23, closed: [1, 2, 3, 4] },
  { name: 'Сол', freq: 392.0, closed: [1, 2, 3] },
  { name: 'Ла', freq: 440.0, closed: [1, 2] },
  { name: 'Си', freq: 493.88, closed: [1] },
  { name: 'До', freq: 523.25, closed: [2] },
]
const KEYS = [
  { n: 1, y: 40 }, { n: 2, y: 96 }, { n: 3, y: 152 },
  { n: 4, y: 232 }, { n: 5, y: 288 }, { n: 6, y: 344 },
]

/** A saxophone fingering chart you can play: a note sounds for as long as its button is held. */
export default function SaxFingering() {
  const [note, setNote] = useState(NOTES[3])
  const [blowing, setBlowing] = useState(false)
  const audioRef = useRef(null)
  const releaseRef = useRef(null)

  const release = () => {
    releaseRef.current?.()
    releaseRef.current = null
    setBlowing(false)
  }

  const blow = (next) => {
    release()
    setNote(next)
    setBlowing(true)
    const w = /** @type {any} */ (window)
    const Ctx = w.AudioContext || w.webkitAudioContext
    if (!Ctx) return
    if (!audioRef.current) audioRef.current = new Ctx()
    if (audioRef.current.state === 'suspended') audioRef.current.resume()
    releaseRef.current = blowSax(audioRef.current, next.freq)
  }

  useEffect(() => {
    // Let go of the note if the window loses focus while a button is held
    const stop = () => releaseRef.current?.()
    window.addEventListener('blur', stop)
    return () => {
      window.removeEventListener('blur', stop)
      audioRef.current?.close?.()
      audioRef.current = null
    }
  }, [])

  const isHoldKey = (e) => e.key === ' ' || e.key === 'Enter'

  return (
    <div className="mx-auto w-full max-w-90 select-none">
      <p className="m-0 text-center font-display text-4xl text-[#ffdfc0]" aria-live="polite">{note.name}</p>

      <svg viewBox="0 0 320 384" className="mx-auto mt-4 block w-full max-w-80" aria-hidden="true">
        <defs>
          <linearGradient id="sax-brass" x1="0" x2="1">
            <stop offset="0" stopColor="#7d5320" />
            <stop offset="0.35" stopColor="#d9a352" />
            <stop offset="0.6" stopColor="#b47d32" />
            <stop offset="1" stopColor="#6b4519" />
          </linearGradient>
        </defs>
        <rect x="126" y="0" width="68" height="384" rx="34" fill="url(#sax-brass)" />
        {KEYS.map(({ n, y }) => {
          const closed = note.closed.includes(n)
          return (
            <g key={n}>
              <circle cx="160" cy={y} r="22" fill={closed ? '#240005' : '#fff5e9'} stroke="#ffdfc0" strokeWidth="3" />
              {closed && <circle cx="160" cy={y} r="9" fill="#ffdfc0" />}
              {/* Breath leaving the tube while the note sounds */}
              {blowing && closed && <circle cx="160" cy={y} r="22" fill="none" stroke="#ffdfc0" className="origin-center animate-ping [transform-box:fill-box] motion-reduce:hidden" />}
            </g>
          )
        })}
        {[['Лява ръка', 96], ['Дясна ръка', 288]].map(([hand, y]) => (
          <g key={hand}>
            <path d={`M118 ${y - 70} h-10 v140 h10`} fill="none" stroke="#ffdfc0" strokeOpacity="0.5" strokeWidth="2" />
            <text x="96" y={y + 5} textAnchor="end" fill="#ffdfc0" fontSize="15">{hand}</text>
          </g>
        ))}
      </svg>

      <div role="group" aria-label="Ноти" className="mt-6 flex justify-center gap-1.5">
        {NOTES.map((n) => (
          <button
            key={n.name}
            type="button"
            aria-label={`${n.name} – задръж, за да чуеш тона`}
            aria-pressed={n === note}
            onPointerDown={() => blow(n)}
            onPointerUp={release}
            onPointerLeave={release}
            onPointerCancel={release}
            onKeyDown={(e) => { if (isHoldKey(e)) { e.preventDefault(); if (!e.repeat) blow(n) } }}
            onKeyUp={(e) => { if (isHoldKey(e)) release() }}
            onContextMenu={(e) => e.preventDefault()}
            className={`aspect-square min-w-0 flex-1 cursor-pointer touch-manipulation rounded-full border border-[#ffdfc0]/50 p-0 text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0] ${
              n === note ? 'bg-[#ffdfc0] text-[#3f0008]' : 'bg-transparent text-[#ffdfc0] hover:bg-[#ffdfc0]/10'
            }`}
          >
            {n.name}
          </button>
        ))}
      </div>
      <p className="mt-5 mb-0 text-center text-[15px] text-[#ffdfc0]/75">Задръж нота – саксофонът звучи, докато „духаш“.</p>
    </div>
  )
}
