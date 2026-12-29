import { useEffect, useRef, useState } from 'react'
import { FaPlay, FaStop } from 'react-icons/fa'
import { strikePiano } from '../data/pianoNote'

const NAMES = ['До', 'До диез', 'Ре', 'Ре диез', 'Ми', 'Фа', 'Фа диез', 'Сол', 'Сол диез', 'Ла', 'Ла диез', 'Си']
const freqOf = (midi) => 440 * 2 ** ((midi - 69) / 12)

// Keys from the C below middle C (48) up to the G above it (67), placed in percentages of the width
const WHITE = 100 / 12
const KEYS = []
for (let midi = 48, whites = 0; midi <= 67; midi++) {
  const black = NAMES[midi % 12].includes('диез')
  KEYS.push({ midi, black, name: NAMES[midi % 12], left: black ? whites * WHITE - WHITE * 0.3 : whites * WHITE, width: black ? WHITE * 0.6 : WHITE })
  if (!black) whites++
}
const keyOf = Object.fromEntries(KEYS.map((k) => [k.midi, k]))

// Beethoven's "Ode to Joy": [beat, length in beats, key]
const line = (from, notes) => notes.reduce((out, [midi, length]) => {
  const beat = out.length ? out.at(-1)[0] + out.at(-1)[1] : from
  return [...out, [beat, length, midi]]
}, [])
const melody = [
  ...line(0, [[64, 1], [64, 1], [65, 1], [67, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 1], [60, 1], [62, 1], [64, 1], [64, 1.5], [62, 0.5], [62, 2]]),
  ...line(16, [[64, 1], [64, 1], [65, 1], [67, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 1], [60, 1], [62, 1], [64, 1], [62, 1.5], [60, 0.5], [60, 2]]),
]
// Left hand: two long notes to a bar
const bass = [48, 52, 55, 50, 48, 52, 55, 55, 48, 52, 55, 50, 48, 52, 55, 48].map((midi, i) => [i * 2, 2, midi])
const SONG = [...melody, ...bass]
const END = 32
const BEAT = 0.46 // seconds
const AHEAD = 4 // beats visible above the keys

const W = 1200
const H = 520

/** A keyboard you can play, which can also play a piece with each note falling onto its key. */
export default function PianoPlayer() {
  const [beat, setBeat] = useState(null) // position in the piece, or null when stopped
  const [pressed, setPressed] = useState(null)
  const audioRef = useRef(null)
  const outputRef = useRef(null)
  const startRef = useRef(0)
  const frameRef = useRef(0)
  const timerRef = useRef(0)

  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current)
    clearTimeout(timerRef.current)
    audioRef.current?.close?.()
    audioRef.current = null
  }, [])

  const audio = () => {
    const w = /** @type {any} */ (window)
    const Ctx = w.AudioContext || w.webkitAudioContext
    if (!Ctx) return null
    if (!audioRef.current) audioRef.current = new Ctx()
    if (audioRef.current.state === 'suspended') audioRef.current.resume()
    return audioRef.current
  }

  const stop = () => {
    cancelAnimationFrame(frameRef.current)
    outputRef.current?.disconnect() // silences everything still scheduled
    outputRef.current = null
    setBeat(null)
  }

  const tick = () => {
    const now = (audioRef.current.currentTime - startRef.current) / BEAT
    if (now > END + 2) return stop()
    setBeat(now)
    frameRef.current = requestAnimationFrame(tick)
  }

  const play = () => {
    const ctx = audio()
    if (!ctx) return
    const output = ctx.createGain()
    output.connect(ctx.destination)
    outputRef.current = output
    startRef.current = ctx.currentTime + AHEAD * BEAT * 0.5
    SONG.forEach(([at, , midi]) => strikePiano(ctx, freqOf(midi), output, startRef.current + at * BEAT))
    setBeat(-AHEAD / 2)
    frameRef.current = requestAnimationFrame(tick)
  }

  const tap = (midi) => {
    const ctx = audio()
    if (ctx) strikePiano(ctx, freqOf(midi))
    setPressed(midi)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setPressed(null), 260)
  }

  const playing = beat !== null
  const now = beat ?? 0
  const lit = new Set(playing ? SONG.filter(([at, length]) => now >= at && now < at + length - 0.08).map((n) => n[2]) : [])
  if (pressed) lit.add(pressed)

  return (
    <div className="mx-auto w-full max-w-110">
      <p className="m-0 text-center font-display text-3xl text-[#ffdfc0]">Ода на радостта</p>
      <p className="mt-1 mb-4 text-center text-[14px] text-[#ffdfc0]/70">Лудвиг ван Бетовен</p>

      {/* Notes fall towards their keys: peach for the right hand, amber for the left */}
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" aria-hidden="true">
        {KEYS.filter((k) => !k.black).map((k) => (
          <line key={k.midi} x1={(k.left / 100) * W} x2={(k.left / 100) * W} y1="0" y2={H} stroke="#ffdfc0" strokeOpacity="0.08" strokeWidth="2" />
        ))}
        {SONG.map(([at, length, midi]) => {
          if (at - now > AHEAD || at + length - now < 0) return null
          const key = keyOf[midi]
          const perBeat = H / AHEAD
          const bottom = H - (at - now) * perBeat
          return (
            <rect key={`${at}-${midi}`} x={(key.left / 100) * W + 10} width={(key.width / 100) * W - 20} y={bottom - length * perBeat + 8}
              height={length * perBeat - 8} rx="18" fill={midi >= 60 ? '#ffdfc0' : '#e8a54b'} />
          )
        })}
      </svg>

      <div className="relative h-32 rounded-b-xl border-t-4 border-[#7a1020] bg-[#120002] sm:h-36">
        {KEYS.map(({ midi, black, name, left, width }) => (
          <button
            key={midi}
            type="button"
            onClick={() => tap(midi)}
            aria-label={`${name} – чуй тона`}
            style={{ left: `${left}%`, width: `${width}%` }}
            className={`absolute top-0 cursor-pointer rounded-b-md p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#7a1020] ${
              black ? 'z-10 h-3/5 border-none' : 'h-full border-x border-b-0 border-t-0 border-solid border-[#120002]'
            } ${lit.has(midi) ? 'bg-[#e8a54b]' : black ? 'bg-[#240005]' : 'bg-[#fff5e9]'}`}
          />
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={playing ? stop : play}
          className="t-press inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#ffdfc0]/50 bg-transparent px-7 py-3.5 text-[15px] font-medium text-[#ffdfc0] hover:bg-[#ffdfc0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]"
        >
          {playing ? <FaStop aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {playing ? 'Спри' : 'Изсвири мелодията'}
        </button>
      </div>
    </div>
  )
}
