import { useEffect, useState } from 'react'

export default function useTypewriter(lines, typingSpeed = 75, holdDelay = 1400) {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const activeLine = lines[lineIndex] ?? ''

    const timeout = setTimeout(
      () => {
        if (!isDeleting && charIndex < activeLine.length) {
          setCharIndex((value) => value + 1)
          return
        }

        if (!isDeleting && charIndex === activeLine.length) {
          setIsDeleting(true)
          return
        }

        if (isDeleting && charIndex > 0) {
          setCharIndex((value) => value - 1)
          return
        }

        setIsDeleting(false)
        setLineIndex((value) => (value + 1) % lines.length)
      },
      !isDeleting && charIndex === activeLine.length
        ? holdDelay
        : isDeleting
          ? typingSpeed / 2
          : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [charIndex, holdDelay, isDeleting, lineIndex, lines, typingSpeed])

  return `${lines[lineIndex]?.slice(0, charIndex) ?? ''}`
}
