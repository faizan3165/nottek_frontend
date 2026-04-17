import { formatTime } from '@/shared/utils/format'

interface TimerProps {
  elapsed: number
  onStop: () => void
}

export function Timer({ elapsed, onStop }: TimerProps) {
  return (
    <div className="center">
      <div className="recording-indicator">
        <span className="pulse" />
        {formatTime(elapsed)}
      </div>

      <button className="btn-stop" onClick={onStop}>
        Stop
      </button>
    </div>
  )
}
