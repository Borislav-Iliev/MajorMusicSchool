// A synthesised тъпан: a wide wooden drum with two skin heads. No audio files needed.
// The thick beater (очукалка) strikes one head, the thin stick (пръчка) the other.

// A struck skin rings in several unrelated tones at once, not in one clean note:
// [times the lowest tone, loudness, how long it rings in seconds]
const SKIN = [[1, 0.45, 0.6], [1.59, 1, 0.42], [2.14, 0.7, 0.3], [2.3, 0.45, 0.24], [2.92, 0.35, 0.18], [3.6, 0.25, 0.12]]

const noises = new WeakMap() // one second of noise per audio context
function noise(ctx) {
  if (!noises.has(ctx)) {
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    noises.set(ctx, buffer)
  }
  return noises.get(ctx)
}

function fade(ctx, out, at, level, seconds) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(level, at + 0.002)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds)
  gain.connect(out)
  return gain
}

function skin(ctx, out, at, base, level, length) {
  SKIN.forEach(([ratio, loud, ring]) => {
    const osc = ctx.createOscillator()
    // the skin is stretched by the blow and settles a little, far less than a kick drum's swoop
    osc.frequency.setValueAtTime(base * ratio * 1.07, at)
    osc.frequency.setTargetAtTime(base * ratio, at, 0.015)
    osc.connect(fade(ctx, out, at, level * loud, ring * length))
    osc.start(at)
    osc.stop(at + ring * length + 0.02)
  })
}

function crack(ctx, out, at, type, frequency, q, level, seconds) {
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  source.buffer = noise(ctx)
  filter.type = type
  filter.frequency.value = frequency
  filter.Q.value = q
  source.connect(filter).connect(fade(ctx, out, at, level, seconds))
  source.start(at, Math.random() * 0.5, seconds + 0.02)
}

/** One stroke at time `at`. `deep` picks the beater, otherwise the thin stick. */
export function tapanHit(ctx, out, at, deep, level) {
  if (deep) {
    skin(ctx, out, at, 92, level * 0.42, 1)
    crack(ctx, out, at, 'bandpass', 850, 1.1, level * 1.3, 0.05) // wood knocking on skin
  } else {
    skin(ctx, out, at, 235, level * 0.3, 0.28)
    crack(ctx, out, at, 'highpass', 2600, 0.7, level * 1.1, 0.045) // the snap of the switch
    crack(ctx, out, at, 'bandpass', 5200, 3, level * 1.2, 0.025)
  }
}
