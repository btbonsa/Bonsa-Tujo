"use client"

import { useEffect, useState } from "react"

type TypingAnimationProps = {
  words: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  className?: string
}

export default function TypingAnimation({
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
  className = "",
}: TypingAnimationProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState(() => words[0] ?? "")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[currentWordIndex] ?? ""
    if (!currentWord) return

    const isComplete = currentText === currentWord
    const isEmpty = currentText === ""

    const timeout = window.setTimeout(() => {
      if (isDeleting) {
        if (isEmpty) {
          setCurrentWordIndex((index) => (index + 1) % words.length)
          setIsDeleting(false)
          return
        }

        setCurrentText((text) => text.slice(0, -1))
        return
      }

      if (isComplete) {
        setIsDeleting(true)
        return
      }

      setCurrentText((text) => currentWord.slice(0, text.length + 1))
    }, isDeleting ? deletingSpeed : isComplete ? pauseDuration : typingSpeed)

    return () => window.clearTimeout(timeout)
  }, [currentText, currentWordIndex, deletingSpeed, isDeleting, pauseDuration, typingSpeed, words])

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
