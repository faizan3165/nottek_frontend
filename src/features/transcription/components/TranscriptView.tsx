import { useEffect, useRef } from 'react'

import { formatTime } from '@/shared/utils/format'

import type { Segment } from '../types'

interface TranscriptViewProps {
  segments: Segment[]
  onReset: () => void
}

export function TranscriptView({ segments, onReset }: TranscriptViewProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [segments])

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-4 border-b border-white/[0.05] flex-shrink-0">
        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-zinc-600">
          Transcript
        </span>

        <button
          onClick={onReset}
          className="text-xs text-zinc-500 hover:text-zinc-200
                     border border-white/[0.08] hover:border-white/[0.18]
                     px-3.5 py-1.5 rounded-lg
                     transition-all duration-200 hover:bg-white/[0.03]"
        >
          New Recording
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-3">
        {segments.map((seg, i) => (
          <div
            key={`${i}-${seg.start}`}
            className="group flex gap-5 py-4 border-b border-white/[0.04] last:border-0 animate-slide-up select-text"
          >
            <span className="w-10 flex-shrink-0 font-mono text-[11px] text-zinc-700 pt-[3px] tabular-nums group-hover:text-zinc-500 transition-colors">
              {formatTime(seg.start)}
            </span>

            <p className="m-0 text-sm text-zinc-300 leading-relaxed group-hover:text-zinc-200 transition-colors">
              {seg.text}
            </p>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>
    </div>
  )
}
