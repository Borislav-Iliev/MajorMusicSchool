import { useEffect, useRef, useState } from 'react'
import { FaPlay, FaStop } from 'react-icons/fa'

// Bulgarian uneven metres, counted in eighths: 2 is a short step, 3 a long one
const DANCES = [
  { name: 'Пайдушко', metre: '5/8', groups: [2, 3], eighth: 0.16 },
  { name: 'Ръченица', metre: '7/8', groups: [2, 2, 3], eighth: 0.15 },
  { name: 'Дайчово', metre: '9/8', groups: [2, 2, 2, 3], eighth: 0.16 },
  { name: 'Копаница', metre: '11/8', groups: [2, 2, 3, 2, 2], eighth: 0.135 },
]

const CELL = 10
const stitches = (radius) => {
  const out = []
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dy = -radius; dy <= radius; dy++) {
      const ring = Math.abs(dx) + Math.abs(dy)
      // a diamond outline around a smaller solid heart
      if (ring === radius || ring <= radius - 2) out.push([dx, dy])
    }
  }
  return out
}
const cross = (x, y) => `M${x - 3.5} ${y - 3.5}l7 7m0-7l-7 7`

/** The dance rhythm drawn as embroidery: one motif per beat, wider for the long one. */
function Embroidery({ groups, active }) {
  const widths = groups.map((g) => (g === 3 ? 9 : 7)) // in stitches
  const columns = widths.reduce((sum, w) => sum + w + 1, -1)
  const lefts = widths.map((_, i) => widths.slice(0, i).reduce((sum, w) => sum + w + 1, 0))
  const width = columns * CELL
  const border = (y) => Array.from({ length: columns }, (_, c) => cross(c * CELL + 5, y + (c % 4 === 2 ? 2 : c % 2) * CELL)).join('')

  return (
    <svg viewBox={`0 0 ${width} 170`} className="block h-44 w-full" aria-hidden="true" fill="none" strokeLinecap="round" strokeWidth="2.6">
      <path d={border(5)} stroke="#ffdfc0" strokeOpacity="0.45" />
      <path d={border(145)} stroke="#ffdfc0" strokeOpacity="0.45" />
      {groups.map((g, i) => (
        <path
          key={i}
          d={stitches(g === 3 ? 4 : 3).map(([dx, dy]) => cross((lefts[i] + widths[i] / 2 + dx) * CELL, 85 + dy * CELL)).join('')}
          stroke={active === i ? '#e8a54b' : '#ffdfc0'}
          strokeOpacity={active === null || active === i ? 1 : 0.55}
        />
      ))}
    </svg>
  )
}

// A тъпан: the deep beater on the strong beats, the thin stick on the rest
function hit(ctx, out, at, deep, level) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(level, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + (deep ? 0.35 : 0.06))
  gain.connect(out)
  if (deep) {
    const osc = ctx.createOscillator()
    osc.frequency.setValueAtTime(150, at)
    osc.frequency.exponentialRampToValueAtTime(62, at + 0.12)
    osc.connect(gain)
    osc.start(at)
    osc.stop(at + 0.36)
    return
  }
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.06), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const noise = ctx.createBufferSource()
  const band = ctx.createBiquadFilter()
  noise.buffer = buffer
  band.type = 'bandpass'
  band.frequency.value = 2400
  band.Q.value = 1.2
  noise.connect(band).connect(gain)
  noise.start(at)
}

export default function FolkRhythm() {
  const [dance, setDance] = useState(DANCES[1])
  const [playing, setPlaying] = useState(false)
  const [active, setActive] = useState(null) // which beat of the bar is sounding
  const audioRef = useRef(null)
  const outRef = useRef(null)
  const frameRef = useRef(0)

  const stop = () => {
    cancelAnimationFrame(frameRef.current)
    outRef.current?.disconnect()
    outRef.current = null
    setPlaying(false)
    setActive(null)
  }

  const play = (next) => {
    stop()
    const w = /** @type {any} */ (window)
    const Ctx = w.AudioContext || w.webkitAudioContext
    if (!Ctx) return
    if (!audioRef.current) audioRef.current = new Ctx()
    const ctx = audioRef.current
    if (ctx.state === 'suspended') ctx.resume()
    const out = ctx.createGain()
    out.connect(ctx.destination)
    outRef.current = out
    setPlaying(true)

    const starts = next.groups.map((_, i) => next.groups.slice(0, i).reduce((a, b) => a + b, 0))
    const bar = next.groups.reduce((a, b) => a + b, 0) * next.eighth
    let origin = ctx.currentTime + 0.1
    let scheduled = 0 // bars already handed to the audio clock
    const tick = () => {
      // After a hidden tab, carry on from now instead of playing the missed bars all at once
      if (ctx.currentTime > origin + (scheduled + 1) * bar) { origin = ctx.currentTime; scheduled = 0 }
      while (origin + scheduled * bar < ctx.currentTime + 0.2) {
        const t = origin + scheduled * bar
        next.groups.forEach((g, i) => {
          const at = t + starts[i] * next.eighth
          const deep = i === 0 || g === 3
          hit(ctx, out, at, deep, deep ? 0.55 : 0.3)
          for (let e = 1; e < g; e++) hit(ctx, out, at + e * next.eighth, false, 0.09)
        })
        scheduled++
      }
      const position = (((ctx.currentTime - origin) % bar) + bar) % bar / next.eighth
      setActive(ctx.currentTime < origin ? null : starts.findLastIndex((s) => position >= s))
      frameRef.current = requestAnimationFrame(tick)
    }
    tick()
  }

  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current)
    audioRef.current?.close?.()
    audioRef.current = null
  }, [])

  return (
    <div className="mx-auto w-full max-w-110">
      <p className="m-0 text-center font-display text-3xl text-[#ffdfc0]">
        {dance.name} <span className="text-[#ffdfc0]/70 lining-nums">{dance.metre}</span>
      </p>
      <p className="mt-1 mb-5 text-center text-[14px] text-[#ffdfc0]/70">
        {dance.groups.map((g) => (g === 3 ? 'дълъг' : 'къс')).join(', ')}
      </p>

      <Embroidery groups={dance.groups} active={active} />

      <div role="group" aria-label="Хора" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {DANCES.map((d) => (
          <button
            key={d.name}
            type="button"
            onClick={() => { setDance(d); if (playing) play(d) }}
            aria-pressed={d === dance}
            className={`t-press min-h-11 cursor-pointer rounded-full border border-[#ffdfc0]/50 px-2 text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0] ${
              d === dance ? 'bg-[#ffdfc0] text-[#3f0008]' : 'bg-transparent text-[#ffdfc0] hover:bg-[#ffdfc0]/10'
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={() => (playing ? stop() : play(dance))}
          className="t-press inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#ffdfc0]/50 bg-transparent px-7 py-3.5 text-[15px] font-medium text-[#ffdfc0] hover:bg-[#ffdfc0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfc0]"
        >
          {playing ? <FaStop aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {playing ? 'Спри' : 'Чуй тъпана'}
        </button>
      </div>
    </div>
  )
}
