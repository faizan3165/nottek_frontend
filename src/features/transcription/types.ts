export interface Segment {
  start: number
  end: number
  text: string
}

export interface TranscribeResponse {
  text: string
  segments: Segment[]
  language: string
}

export type RecordingStatus = 'idle' | 'recording' | 'transcribing' | 'done' | 'error'
