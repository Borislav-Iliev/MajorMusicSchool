// A synthesised steel-string acoustic guitar. No audio files needed.
// The string is Karplus–Strong (a pluck looping through a delay line); the wooden body is a few resonances.

const DAMPING = 0.22 // share of the older sample in the loop: lower keeps the string bright for longer

function stringSamples(sampleRate, freq) {
  const ring = Math.max(3, 5.5 - freq / 130) // seconds: low strings ring longer
  const data = new Float32Array(Math.floor(sampleRate * ring))
  const period = Math.floor(sampleRate / freq - DAMPING)

  // The pick: bright noise, with the overtones removed that a pluck near the bridge does not excite
  const burst = new Float32Array(period + 1)
  let smooth = 0
  for (let i = 0; i < burst.length; i++) {
    smooth = 0.35 * smooth + 0.65 * (Math.random() * 2 - 1)
    burst[i] = smooth
  }
  const pickAt = Math.round(period * 0.16)
  let mean = 0
  let peak = 0
  for (let i = 0; i <= period; i++) {
    data[i] = burst[i] - burst[(i + burst.length - pickAt) % burst.length]
    mean += data[i] / (period + 1)
  }
  for (let i = 0; i <= period; i++) peak = Math.max(peak, Math.abs((data[i] -= mean)))
  for (let i = 0; i <= period; i++) data[i] *= 0.8 / peak

  const loss = 0.001 ** (1 / (freq * ring))
  for (let i = period + 1; i < data.length; i++) {
    data[i] = loss * ((1 - DAMPING) * data[i - period] + DAMPING * data[i - period - 1])
  }
  const fade = Math.floor(sampleRate * 0.3)
  for (let i = 0; i < fade; i++) data[data.length - 1 - i] *= i / fade

  // The delay line can only be a whole number of samples long, so fine-tune by playback speed
  return { data, rate: (freq * (period + DAMPING)) / sampleRate }
}

/** The body of the guitar. Make one per audio context and send every string into it. */
export function createGuitarBody(ctx) {
  const stages = [
    ['highpass', 70, 0.7, 0],
    ['peaking', 105, 3, 7], // the air inside the body
    ['peaking', 210, 2.5, 5], // the wooden top
    ['peaking', 650, 1, -4], // takes out the boxy, electronic middle
    ['highshelf', 3000, 0.7, 4], // the sparkle of steel strings
    ['lowpass', 7500, 0.7, 0],
  ].map(([type, frequency, q, gain]) => {
    const filter = ctx.createBiquadFilter()
    filter.type = type
    filter.frequency.value = frequency
    filter.Q.value = q
    filter.gain.value = gain
    return filter
  })
  // Keeps a full six-string strum from distorting
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -10
  limiter.ratio.value = 6
  limiter.attack.value = 0.003

  stages.reduce((from, to) => (from.connect(to), to)).connect(limiter).connect(ctx.destination)
  return stages[0]
}

/** Plucks one string at time `at` and returns the source, so it can be silenced. */
export function pluckString(ctx, body, freq, at) {
  const { data, rate } = stringSamples(ctx.sampleRate, freq)
  const source = ctx.createBufferSource()
  const gain = ctx.createGain()
  source.buffer = ctx.createBuffer(1, data.length, ctx.sampleRate)
  source.buffer.copyToChannel(data, 0)
  source.playbackRate.value = rate
  gain.gain.value = 0.55 * (0.85 + Math.random() * 0.3) // no two plucks are equally hard
  source.connect(gain).connect(body)
  source.start(at)
  return source
}
