// A synthesised nylon-string classical guitar. No audio files needed.
// The string is Karplus–Strong (a pluck looping through a delay line); the wooden body is a few resonances.

const DAMPING = 0.26 // share of the older sample in the loop: lower keeps the string bright for longer

function stringSamples(sampleRate, freq) {
  const ring = Math.max(2.2, 4.2 - freq / 130) // seconds: low strings ring longer
  const data = new Float32Array(Math.floor(sampleRate * ring))
  const period = Math.floor(sampleRate / freq - DAMPING)

  // A fingertip near the soundhole: the string is pulled into a soft-cornered triangle and let go,
  // with only a trace of the noise of skin and nail
  const pluckAt = Math.round(period * 0.22)
  let shape = new Float32Array(period + 1)
  for (let i = 0; i <= period; i++) shape[i] = i < pluckAt ? i / pluckAt : (period - i) / (period - pluckAt)
  const soften = Math.max(1, Math.round(period * 0.012)) // the width of the fingertip
  for (let pass = 0; pass < 2; pass++) {
    const from = shape
    shape = from.map((_, i) => {
      let sum = 0
      for (let j = -soften; j <= soften; j++) sum += from[(i + j + from.length) % from.length]
      return sum / (2 * soften + 1)
    })
  }
  let smooth = 0
  for (let i = 0; i <= period; i++) {
    smooth = 0.45 * smooth + 0.55 * (Math.random() * 2 - 1)
    // taking the slope of the shape gives the overtones a plucked string sends into the bridge
    data[i] = (shape[(i + 1) % shape.length] - shape[i]) * period * 0.5 + smooth * 0.7
  }
  let mean = 0
  let peak = 0
  for (let i = 0; i <= period; i++) {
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
    ['highpass', 65, 0.7, 0],
    ['peaking', 100, 2.5, 4], // the air inside the body
    ['peaking', 200, 2, 3], // the wooden top
    ['peaking', 420, 1.5, 2], // warmth
    ['highshelf', 2800, 0.7, -3], // nylon has little sparkle
    ['lowpass', 5500, 0.7, 0],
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
  gain.gain.value = 0.26 * (0.85 + Math.random() * 0.3) // no two plucks are equally hard
  source.connect(gain).connect(body)
  source.start(at)
  return source
}
