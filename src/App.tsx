import { RecordButton } from '@/features/transcription/components/RecordButton'
import { TranscriptView } from '@/features/transcription/components/TranscriptView'
import { useRecorder } from '@/features/transcription/hooks/useRecorder'
import { formatTime } from '@/shared/utils/format'

import './styles/globals.css'

export default function App() {
  const { status, segments, elapsed, error, startRecording, stopRecording, reset } = useRecorder()

  return (
    <div
      className="flex flex-col h-screen text-white overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 140% 40% at 50% -10%, #1c0707 0%, #09090b 45%)' }}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-white/[0.05] flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-red-500" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white leading-none">quiltr</h1>
            <p className="text-[10px] text-zinc-700 mt-0.5 tracking-widest uppercase">no bots · no cloud</p>
          </div>
        </div>

        {status === 'done' && (
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-600">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70" />
            Transcription complete
          </div>
        )}
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* ── Idle ── */}
        {status === 'idle' && (
          <div className="flex-1 flex items-center justify-center">
            <RecordButton onStart={startRecording} />
          </div>
        )}

        {/* ── Recording ── */}
        {status === 'recording' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              <span className="text-sm font-mono font-medium text-zinc-300 tabular-nums">
                {formatTime(elapsed)}
              </span>
              <span className="text-xs text-zinc-700">Recording</span>
            </div>

            <button
              onClick={stopRecording}
              className="text-xs text-zinc-500 hover:text-zinc-100
                         border border-white/[0.08] hover:border-white/[0.2]
                         bg-transparent hover:bg-white/[0.04]
                         px-3.5 py-1.5 rounded-lg
                         transition-all duration-200"
            >
              Stop recording
            </button>
          </div>
        )}

        {/* ── Transcribing ── */}
        {status === 'transcribing' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 animate-dots" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 animate-dots [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 animate-dots [animation-delay:0.4s]" />
            </div>
            <span className="text-xs text-zinc-600 tracking-widest uppercase">Transcribing</span>
          </div>
        )}

        {/* ── Error ── */}
        {status === 'error' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8 text-center">
            <div className="w-11 h-11 rounded-full bg-red-500/[0.08] border border-red-500/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5 text-red-400">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>

            <div className="space-y-1.5">
              <p className="text-sm text-zinc-300">{error}</p>
              <p className="text-xs text-zinc-600">Check the backend is running and try again</p>
            </div>

            <button
              onClick={reset}
              className="text-sm text-zinc-400 hover:text-zinc-100
                         border border-white/[0.08] hover:border-white/[0.18]
                         px-5 py-2 rounded-lg
                         transition-all duration-200 hover:bg-white/[0.03]"
            >
              Try again
            </button>
          </div>
        )}

        {/* ── Done ── */}
        {status === 'done' && (
          <TranscriptView segments={segments} onReset={reset} />
        )}

      </main>
    </div>
  )
}
