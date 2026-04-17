import { useEffect, useState } from 'react'

interface AnimatedTextProps {
  text: string
  animate: boolean
}

const WORD_DELAY_MS = 60

export function AnimatedText({ text, animate }: AnimatedTextProps) {
  const [visibleCount, setVisibleCount] = useState(() => (animate ? 0 : Infinity))

  useEffect(() => {
    if (!animate) {
      setVisibleCount(Infinity)
      return
    }

    setVisibleCount(0)
    const words = text.split(' ')
    let i = 0

    const interval = setInterval(() => {
      i++
      setVisibleCount(i)
      if (i >= words.length) clearInterval(interval)
    }, WORD_DELAY_MS)

    return () => clearInterval(interval)
  }, [text, animate])

  if (!animate || visibleCount === Infinity) {
    return <>{text}</>
  }

  const words = text.split(' ')

  return (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          className={
            i < visibleCount
              ? 'opacity-100 transition-opacity duration-100'
              : 'opacity-0'
          }
        >
          {word}{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  )
}
