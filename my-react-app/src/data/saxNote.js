// A synthesised alto saxophone note that sounds for as long as it is "blown". No audio files needed.

/** Starts a note and returns a function that releases it. */
export function blowSax(ctx, freq) {
  const t0 = ctx.currentTime

  // A reed gives every overtone, fading gently upwards
  const real = new Float32Array(24)
  const imag = new Float32Array(24)
  for (let n = 1; n < 24; n++) imag[n] = (n === 2 || n === 3 ? 1.3 : 1) / n ** 1.15
  const osc = ctx.createOscillator()
  osc.setPeriodicWave(ctx.createPeriodicWave(real, imag))
  osc.frequency.setValueAtTime(freq * 0.985, t0) // the pitch settles up into place
  osc.frequency.setTargetAtTime(freq, t0, 0.04)

  // Vibrato arrives only once the note is held
  const vibrato = ctx.createOscillator()
  const depth = ctx.createGain()
  vibrato.frequency.value = 5
  depth.gain.setValueAtTime(0, t0 + 0.35)
  depth.gain.linearRampToValueAtTime(freq * 0.0035, t0 + 0.9)
  vibrato.connect(depth).connect(osc.frequency)

  // The brass tube: a nasal resonance, and a tone that opens up as the breath builds
  const nasal = ctx.createBiquadFilter()
  nasal.type = 'peaking'
  nasal.frequency.value = 900
  nasal.Q.value = 1.4
  nasal.gain.value = 8
  const tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.Q.value = 0.8
  tone.frequency.setValueAtTime(700, t0)
  tone.frequency.setTargetAtTime(2600, t0, 0.07)

  // Air rushing through the mouthpiece
  const noise = ctx.createBufferSource()
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer
  noise.loop = true
  const hiss = ctx.createBiquadFilter()
  hiss.type = 'bandpass'
  hiss.frequency.value = 1800
  hiss.Q.value = 0.7
  const air = ctx.createGain()
  air.gain.value = 0.09

  const breath = ctx.createGain()
  breath.gain.setValueAtTime(0, t0)
  breath.gain.linearRampToValueAtTime(0.12, t0 + 0.06)
  breath.gain.setTargetAtTime(0.095, t0 + 0.06, 0.2)

  osc.connect(nasal).connect(tone).connect(breath)
  noise.connect(hiss).connect(air).connect(breath)
  breath.connect(ctx.destination)
  const sources = [osc, vibrato, noise]
  sources.forEach((s) => s.start(t0))

  let released = false
  return () => {
    if (released) return
    released = true
    const from = Math.max(ctx.currentTime, t0 + 0.3) // even a quick tap sounds as a short note
    breath.gain.cancelScheduledValues(from)
    breath.gain.setTargetAtTime(0, from, 0.06)
    sources.forEach((s) => s.stop(from + 0.5))
  }
}
