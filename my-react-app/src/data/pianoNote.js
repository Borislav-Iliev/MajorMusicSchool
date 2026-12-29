// A synthesised piano note: a hammer knock, then slightly stretched overtones that die away,
// the high ones first. No audio files needed.
const PARTIALS = [1, 0.55, 0.3, 0.2, 0.12, 0.08, 0.05, 0.03]
const STIFFNESS = 0.0004 // real strings are stiff, so upper overtones ring a little sharp
export const NOTE_SECONDS = 2.8

export function strikePiano(ctx, freq, destination = ctx.destination, at = ctx.currentTime) {
  const t0 = at
  const end = t0 + NOTE_SECONDS
  const register = Math.sqrt(261.63 / freq) // low notes ring longer than high ones

  // Fades the very end to silence, so the note never clicks off
  const out = ctx.createGain()
  out.gain.setValueAtTime(0.16, t0)
  out.gain.setValueAtTime(0.16, end - 0.4)
  out.gain.linearRampToValueAtTime(0, end)
  out.connect(destination)

  PARTIALS.forEach((level, i) => {
    const n = i + 1
    const ring = (1.2 * register) / (1 + 0.65 * i)

    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t0)
    env.gain.linearRampToValueAtTime(level, t0 + 0.004)
    // A quick drop right after the strike, then a long, quiet tail
    env.gain.setTargetAtTime(level * 0.4, t0 + 0.004, 0.09)
    env.gain.setTargetAtTime(0, t0 + 0.25, ring)
    env.connect(out)

    // The lower overtones come from two strings tuned a hair apart, which gives the shimmer
    const strings = n <= 3 ? [-1, 1] : [0]
    strings.forEach((cents) => {
      const osc = ctx.createOscillator()
      const share = ctx.createGain()
      osc.frequency.value = n * freq * Math.sqrt(1 + STIFFNESS * n * n)
      osc.detune.value = cents
      share.gain.value = 1 / strings.length
      osc.connect(share).connect(env)
      osc.start(t0)
      osc.stop(end)
    })
  })

  // The felt hammer hitting the string: a very short burst of soft noise
  const length = Math.floor(ctx.sampleRate * 0.03)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3
  const noise = ctx.createBufferSource()
  const soften = ctx.createBiquadFilter()
  const knock = ctx.createGain()
  noise.buffer = buffer
  soften.type = 'lowpass'
  soften.frequency.value = Math.min(freq * 6, 4000)
  knock.gain.value = 0.35
  noise.connect(soften).connect(knock).connect(out)
  noise.start(t0)
}
