import { useEffect, useRef, useState } from 'react'
import './ScrollBackground.css'

const FRAME_COUNT = 300
const getFramePath = (index) => `/scroll-frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`

function ScrollBackground() {
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const isTicking = useRef(false)
  const [imagesLoaded, setImagesLoaded] = useState(false)

  useEffect(() => {
    let loadedCount = 0
    const images = []

    const handleLoad = () => {
      loadedCount += 1
      if (loadedCount === FRAME_COUNT) setImagesLoaded(true)
    }

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image()
      img.src = getFramePath(i)
      img.onload = handleLoad
      img.onerror = handleLoad
      images.push(img)
    }

    imagesRef.current = images
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const drawFrame = (index) => {
      const img = imagesRef.current[index]
      if (!img || !img.complete || img.naturalWidth === 0) return
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
      const x = (canvas.width - img.width * scale) / 2
      const y = (canvas.height - img.height * scale) / 2
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
    }

    const updateFrame = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
      const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(progress * FRAME_COUNT))
      drawFrame(frameIndex)
    }

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      updateFrame()
    }

    const handleScroll = () => {
      if (isTicking.current) return
      isTicking.current = true
      window.requestAnimationFrame(() => {
        updateFrame()
        isTicking.current = false
      })
    }

    handleResize()

    if (!prefersReducedMotion) {
      window.addEventListener('scroll', handleScroll, { passive: true })
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [imagesLoaded])

  return (
    <div className="scroll-background" aria-hidden="true">
      <canvas ref={canvasRef} className="scroll-background-canvas"></canvas>
      <div className="scroll-background-overlay"></div>
    </div>
  )
}

export default ScrollBackground