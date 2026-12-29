import { useEffect, useRef, useState } from 'react'
import { strikePiano } from '../data/pianoNote'

const W = 320
const H = 180

// One octave from middle C. `black` is the sharp that sits just after the key.
const NOTES = [
  { name: 'До', freq: 261.63, black: { name: 'До диез', freq: 277.18 } },
  { name: 'Ре', freq: 293.66, black: { name: 'Ре диез', freq: 311.13 } },
  { name: 'Ми', freq: 329.63 },
  { name: 'Фа', freq: 349.23, black: { name: 'Фа диез', freq: 369.99 } },
  { name: 'Сол', freq: 392.0, black: { name: 'Сол диез', freq: 415.3 } },
  { name: 'Ла', freq: 440.0, black: { name: 'Ла диез', freq: 466.16 } },
  { name: 'Си', freq: 493.88 },
  { name: 'До', freq: 523.25 },
]

// A standing wave: the higher the note, the more waves fit in the same width.
function wavePath(freq, amp) {
  const cycles = (freq / 261.63) * 3
  let d = `M0 ${H / 2}`
  for (let x = 2; x <= W; x += 2) {
    const envelope = Math.sin((Math.PI * x) / W)
    d += ` L${x} ${(H / 2 + amp * envelope * Math.sin((2 * Math.PI * cycles * x) / W)).toFixed(1)}`
  }
  return d
}

/** A one-octave keyboard that plays the chosen note, with its sound wave above. */
export default function VocalWarmup() {
  const [note, setNote] = useState(null)
  const audioRef = useRef(null)
  const pathRef = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current)
    audioRef.current?.close?.()
    audioRef.current = null
  }, [])

  const sound = (freq) => {
    const w = /** @type {any} */ (window)
    const Ctx = w.AudioContext || w.webkitAudioContext
    if (!Ctx) return
    if (!audioRef.current) audioRef.current = new Ctx()
    const ctx = audioRef.current
    if (ctx.state === 'suspended') ctx.resume()
    strikePiano(ctx, freq)
  }

  const play = (name, freq) => {
    setNote({ name, freq })
    sound(freq)
    cancelAnimationFrame(frameRef.current)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pathRef.current.setAttribute('d', wavePath(freq, 40))
      return
    }
    let start
    const tick = (now) => {
      start ??= now
      const t = (now - start) / 1000
      const amp = t > 1.8 ? 14 : 14 + 56 * Math.exp(-t * 1.6) * Math.cos(t * 30)
      pathRef.current.setAttribute('d', wavePath(freq, amp))
      if (t <= 1.8) frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
  }

  const key = 'cursor-pointer border-none p-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

  return (
    <div className="mx-auto w-full max-w-110">
      <p className="m-0 h-12 text-center font-display text-4xl text-[#ffdfc0]" aria-live="polite">
        {note ? note.name : 'Дай си тон'}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="my-3 block w-full" aria-hidden="true">
        <path ref={pathRef} d={wavePath(261.63, 14)} fill="none" stroke={note ? '#e8a54b' : '#ffdfc0'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="flex gap-1 rounded-xl bg-[#120002] p-2">
        {NOTES.map(({ name, freq, black }, i) => (
          <div key={freq} className="relative flex-1">
            <button
              type="button"
              onClick={() => play(name, freq)}
              aria-label={`${name}${i === 7 ? ' (горно)' : ''} – чуй тона`}
              className={`${key} flex h-36 w-full items-end justify-center rounded-b-md pb-3 text-[13px] font-medium text-[#3f0008] ${
                note?.freq === freq ? 'bg-[#e8a54b]' : 'bg-[#fff5e9] hover:bg-[#ffdfc0]'
              }`}
            >
              {name}
            </button>
            {black && (
              <button
                type="button"
                onClick={() => play(black.name, black.freq)}
                aria-label={`${black.name} – чуй тона`}
                className={`${key} absolute top-0 right-0 z-10 h-22 w-[62%] translate-x-[calc(50%+2px)] rounded-b-md ${
                  note?.freq === black.freq ? 'bg-[#e8a54b]' : 'bg-[#240005] hover:bg-[#5a0d18]'
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 mb-0 text-center text-[15px] text-[#ffdfc0]/75">Натисни клавиш и опитай да изпееш тона.</p>
    </div>
  )
}
