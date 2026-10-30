"use client"

import { useEffect, useRef, useState } from "react"

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_3GJaYKPxdnQG0Q9O26lu6DPmcHu/hf_20260805_192612_e00017a8-56b0-4957-935b-9ffd87663994.mp4"
const CROSSFADE_SECONDS = 1.8
const CROSSFADE_MS = CROSSFADE_SECONDS * 1000

export default function HeroVideoBackground() {
  const videos = useRef<(HTMLVideoElement | null)[]>([null, null])
  const activeIndex = useRef(0)
  const transitioning = useRef(false)
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [visibleIndex, setVisibleIndex] = useState(0)

  useEffect(() => {
    return () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current)
    }
  }, [])

  function checkForLoop(index: number) {
    if (index !== activeIndex.current || transitioning.current) return

    const outgoing = videos.current[index]
    if (!outgoing || !Number.isFinite(outgoing.duration)) return
    if (outgoing.currentTime < outgoing.duration - CROSSFADE_SECONDS) return

    const nextIndex = (index + 1) % videos.current.length
    const incoming = videos.current[nextIndex]
    if (!incoming) return

    transitioning.current = true
    incoming.currentTime = 0
    activeIndex.current = nextIndex
    setVisibleIndex(nextIndex)

    void incoming.play().catch(() => {
      activeIndex.current = index
      setVisibleIndex(index)
      transitioning.current = false
    })

    transitionTimer.current = setTimeout(() => {
      outgoing.pause()
      outgoing.currentTime = 0
      transitioning.current = false
    }, CROSSFADE_MS + 100)
  }

  return (
    <div aria-hidden="true" className="hero-video-stack">
      {[0, 1].map((index) => (
        <video
          key={index}
          ref={(element) => {
            videos.current[index] = element
          }}
          className={`hero-background-video${visibleIndex === index ? " is-visible" : ""}`}
          src={VIDEO_SRC}
          autoPlay={index === 0}
          muted
          loop
          playsInline
          preload="auto"
          onTimeUpdate={() => checkForLoop(index)}
        />
      ))}
    </div>
  )
}
