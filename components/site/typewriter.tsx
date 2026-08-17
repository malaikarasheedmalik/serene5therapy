'use client'

// Typewriter cycles through a list of phrases, typing and deleting each one
// character-by-character with a blinking caret. Used for the hero headline.
import { useEffect, useState } from 'react'

interface TypewriterProps {
  words: string[]
  className?: string
  typingSpeed?: number
  deletingSpeed?: number
  pauseTime?: number
}

export function Typewriter({
  words,
  className,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseTime = 1600,
}: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]

    // Determine how long to wait before the next character update.
    let delay = isDeleting ? deletingSpeed : typingSpeed
    if (!isDeleting && text === current) delay = pauseTime
    if (isDeleting && text === '') delay = 400

    const timeout = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true)
      } else if (isDeleting && text === '') {
        setIsDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
      } else {
        // Add or remove one character.
        setText((prev) =>
          isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1),
        )
      }
    }, delay)

    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime])

  return (
    <span className={className}>
      {text}
      {/* Blinking caret */}
      <span className="ml-1 inline-block w-[3px] animate-pulse bg-current align-middle" style={{ height: '0.9em' }} />
    </span>
  )
}
