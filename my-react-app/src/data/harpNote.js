// A synthesised harp string: a soft, clear pluck that rings on. No audio files needed.
export function pluckHarp(ctx, freq, at = ctx.currentTime) {
  const ring = Math.max(0.35, 0.9 - freq / 2000) // low strings ring longer
  const end = at + ring * 4
  const out = ctx.createGain()
  out.gain.setValueAtTime(0.095, at)
  out.gain.setValueAtTime(0.095, end - 0.3)
  out.gain.linearRampToValueAtTime(0, end)
  out.connect(ctx.destination)

  // overtone number, loudness, how quickly it fades compared with the fundamental
  ;[[1, 1, 1], [2, 0.35, 0.6], [3, 0.16, 0.4], [4, 0.06, 0.25], [5, 0.03, 0.2]].forEach(([n, level, share]) => {
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    osc.frequency.value = freq * n
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(level, at + 0.006)
    env.gain.setTargetAtTime(0, at + 0.006, ring * share)
    osc.connect(env).connect(out)
    osc.start(at)
    osc.stop(end)
  })
}
