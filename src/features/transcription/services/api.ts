import type { TranscribeResponse } from '../types'

const BASE_URL = 'http://localhost:8000/api/v1'

export async function transcribe(wavBlob: Blob): Promise<TranscribeResponse> {
  const formData = new FormData()
  formData.append('audio', wavBlob, 'recording.wav')

  const res = await fetch(`${BASE_URL}/transcribe`, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail ?? `Request failed: ${res.status}`)
  }

  return res.json()
}
