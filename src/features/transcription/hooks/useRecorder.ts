import { useRef, useState } from 'react'

import { transcribe } from '../services/api'
import { toWav } from '../services/audio'
import type { RecordingStatus, Segment } from '../types'

interface UseRecorderReturn {
  status: RecordingStatus
  segments: Segment[]
  elapsed: number
  error: string
  startRecording: () => Promise<void>
  stopRecording: () => void
  reset: () => void
}

export function useRecorder(): UseRecorderReturn {
  const [status, setStatus] = useState<RecordingStatus>('idle')
  const [segments, setSegments] = useState<Segment[]>([])
  const [elapsed, setElapsed] = useState(0)
  const [error, setError] = useState('')

  const mediaRecorder = useRef<MediaRecorder | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const allChunks = useRef<Blob[]>([])

  const startRecording = async () => {
    setError('')
    setSegments([])
    setElapsed(0)
    allChunks.current = []

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm'

    const recorder = new MediaRecorder(stream, { mimeType })

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) allChunks.current.push(e.data)
    }

    recorder.onstop = async () => {
      stream.getTracks().forEach(t => t.stop())
      setStatus('transcribing')

      try {
        const fullBlob = new Blob(allChunks.current, { type: mimeType })
        const wavBlob = await toWav(fullBlob)
        const result = await transcribe(wavBlob)
        setSegments(result.segments)
        setStatus('done')
      } catch (e) {
        console.error('Transcription failed:', e)
        setError('Transcription failed. Check that the backend is running.')
        setStatus('error')
      }
    }

    recorder.start()
    mediaRecorder.current = recorder
    setStatus('recording')
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000)
  }

  const stopRecording = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    mediaRecorder.current?.stop()
  }

  const reset = () => {
    setStatus('idle')
    setSegments([])
    setError('')
    setElapsed(0)
  }

  return { status, segments, elapsed, error, startRecording, stopRecording, reset }
}
