interface RecordButtonProps {
  onStart: () => void
}

export function RecordButton({ onStart }: RecordButtonProps) {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="relative flex items-center justify-center">
        {/* Decorative static rings */}
        <span className="absolute w-48 h-48 rounded-full border border-white/[0.03]" />
        <span className="absolute w-36 h-36 rounded-full border border-red-500/[0.07]" />

        {/* Animated ping ring */}
        <span className="absolute w-24 h-24 rounded-full bg-red-500/[0.08] animate-ping [animation-duration:2.5s]" />

        {/* Main button */}
        <button
          onClick={onStart}
          className="relative z-10 w-20 h-20 rounded-full
                     bg-red-500 hover:bg-red-400
                     shadow-[0_0_50px_rgba(239,68,68,0.2),0_0_100px_rgba(239,68,68,0.08)]
                     hover:shadow-[0_0_60px_rgba(239,68,68,0.4),0_0_120px_rgba(239,68,68,0.15)]
                     hover:scale-105 active:scale-95
                     transition-all duration-300 ease-out
                     flex items-center justify-center group"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-7 h-7 drop-shadow-sm"
          >
            <rect x="9" y="2" width="6" height="11" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0" />
            <line x1="12" y1="17" x2="12" y2="21" />
            <line x1="9" y1="21" x2="15" y2="21" />
          </svg>
        </button>
      </div>

      <div className="text-center space-y-2">
        <p className="text-sm font-medium text-zinc-400 tracking-wide">Click to start recording</p>
        <p className="text-[11px] text-zinc-700 tracking-wider">Audio never leaves your device</p>
      </div>
    </div>
  )
}
