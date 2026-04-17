// Converts any browser-recorded audio blob to 16kHz mono WAV.
// Whisper expects 16kHz mono PCM — sending WAV means the backend
// never needs ffmpeg to decode the audio.
export async function toWav(blob: Blob): Promise<Blob> {
  const audioCtx = new AudioContext()
  const arrayBuffer = await blob.arrayBuffer()
  const decoded = await audioCtx.decodeAudioData(arrayBuffer)
  audioCtx.close()

  const targetSampleRate = 16000
  const offlineCtx = new OfflineAudioContext(
    1,
    Math.ceil(decoded.duration * targetSampleRate),
    targetSampleRate,
  )
  const source = offlineCtx.createBufferSource()
  source.buffer = decoded
  source.connect(offlineCtx.destination)
  source.start(0)

  const resampled = await offlineCtx.startRendering()
  return new Blob([encodeWav(resampled)], { type: 'audio/wav' })
}

function encodeWav(buffer: AudioBuffer): ArrayBuffer {
  const samples = buffer.getChannelData(0)
  const pcm = new Int16Array(samples.length)

  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]))
    pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff
  }

  const wav = new ArrayBuffer(44 + pcm.byteLength)
  const v = new DataView(wav)
  const write = (offset: number, str: string) =>
    [...str].forEach((c, i) => v.setUint8(offset + i, c.charCodeAt(0)))

  write(0, 'RIFF')
  v.setUint32(4, 36 + pcm.byteLength, true)
  write(8, 'WAVE')
  write(12, 'fmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true)              // PCM
  v.setUint16(22, 1, true)              // mono
  v.setUint32(24, buffer.sampleRate, true)
  v.setUint32(28, buffer.sampleRate * 2, true) // byte rate
  v.setUint16(32, 2, true)              // block align
  v.setUint16(34, 16, true)             // bits per sample
  write(36, 'data')
  v.setUint32(40, pcm.byteLength, true)
  new Int16Array(wav, 44).set(pcm)

  return wav
}
