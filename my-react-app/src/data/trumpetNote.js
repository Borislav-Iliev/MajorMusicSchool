// A synthesised trumpet note: a quick, bright attack that opens like brass. No audio files needed.
export function playTrumpet(ctx, freq, at = ctx.currentTime, length = 0.6, out = ctx.destination) {
  const real = new Float32Array(20)
  const imag = new Float32Array(20)
  for (let n = 1; n < 20; n++) imag[n] = (n === 3 || n === 4 ? 1.4 : 1) / n ** 0.9
  const wave = ctx.createPeriodicWave(real, imag)
  const end = at + length

  const tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.Q.value = 1.5
  tone.frequency.setValueAtTime(600, at)
  tone.frequency.linearRampToValueAtTime(4200, at + 0.05) // the "blat" of the attack
  tone.frequency.setTargetAtTime(2400, at + 0.05, 0.12)

  const breath = ctx.createGain()
  breath.gain.setValueAtTime(0, at)
  breath.gain.linearRampToValueAtTime(0.13, at + 0.025)
  breath.gain.setTargetAtTime(0.095, at + 0.025, 0.1)
  breath.gain.setTargetAtTime(0, end, 0.04)
  tone.connect(breath).connect(out)

  const vibrato = ctx.createOscillator()
  const depth = ctx.createGain()
  vibrato.frequency.value = 5.5
  depth.gain.setValueAtTime(0, at + 0.3)
  depth.gain.linearRampToValueAtTime(freq * 0.0035, at + 0.7)
  vibrato.connect(depth)

  const osc = ctx.createOscillator()
  osc.setPeriodicWave(wave)
  osc.frequency.setValueAtTime(freq * 0.975, at)
  osc.frequency.setTargetAtTime(freq, at, 0.015)
  depth.connect(osc.frequency)
  osc.connect(tone)
  for (const source of [osc, vibrato]) {
    source.start(at)
    source.stop(end + 0.3)
  }
}
