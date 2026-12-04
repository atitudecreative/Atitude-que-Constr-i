'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { GalleryPhoto } from '@/server/campaign'
import styles from './landing.module.css'

const AUTOPLAY_MS = 5000

type Slide = { key: string; photo: GalleryPhoto | null; label: string }

// Carrossel acessível: rolagem nativa com snap (funciona com toque e teclado), setas, indicadores
// (pontos só para mouse/toque; no teclado, as setas bastam) e troca automática que pausa
// ao passar o mouse, focar ou com "reduzir movimento" ativado.
export function PhotoCarousel({ photos, placeholderLabels }: { photos: GalleryPhoto[]; placeholderLabels: string[] }) {
  const slides: Slide[] = photos.length
    ? photos.map((photo) => ({ key: `p${photo.slot}-${photo.version}`, photo, label: photo.altText }))
    : placeholderLabels.map((label, i) => ({ key: `ph${i}`, photo: null, label }))

  const trackRef = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slides.length

  const goTo = useCallback(
    (next: number) => {
      const track = trackRef.current
      if (!track) return
      const target = (next + count) % count
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      track.scrollTo({ left: target * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
    },
    [count],
  )

  // Mantém o indicador em sincronia com a rolagem (setas, toque ou teclado).
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setIndex(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1))))
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => goTo(index + 1), AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [paused, index, count, goTo])

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Fotos da obra"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ul ref={trackRef} className={styles.carouselTrack} tabIndex={0} aria-live={paused ? 'polite' : 'off'}>
        {slides.map((slide, i) => (
          <li
            key={slide.key}
            className={styles.carouselSlide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${count}`}
            aria-hidden={i !== index}
          >
            {slide.photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- imagem servida pela própria API com cache
              <img src={slide.photo.src} alt={slide.photo.altText} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
            ) : (
              <div className={`${styles.carouselPlaceholder} t-eyebrow`}>
                <p>{slide.label}</p>
              </div>
            )}
          </li>
        ))}
      </ul>

      {count > 1 && (
        <div className={styles.carouselControls}>
          <button type="button" className={styles.carouselArrow} onClick={() => goTo(index - 1)} aria-label="Foto anterior">
            <span aria-hidden="true">←</span>
          </button>
          <div className={styles.carouselDots}>
            {slides.map((slide, i) => (
              <button
                key={slide.key}
                type="button"
                className={`${styles.carouselDot} ${i === index ? styles.carouselDotActive : ''}`}
                onClick={() => goTo(i)}
                tabIndex={-1}
                aria-label={`Ir para a foto ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button type="button" className={styles.carouselArrow} onClick={() => goTo(index + 1)} aria-label="Próxima foto">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  )
}
