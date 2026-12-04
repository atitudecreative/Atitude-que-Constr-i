import { anchors, hero } from '@/content/landing'
import { ButtonLink } from '@/components/ui/Button'
import styles from './landing.module.css'

export function Hero() {
  return (
    <section id={anchors.top} className={`${styles.section} ${styles.hero}`} aria-labelledby="hero-title">
      {/* O cartão escuro da identidade visual ocupa toda a hero: texto à esquerda, pastor à direita */}
      <div className={`${styles.inner} ${styles.heroCard}`}>
        <div className={styles.heroText}>
          <p className={`${styles.heroEyebrow} t-eyebrow`}>{hero.eyebrow}</p>
          <h1 id="hero-title" className="t-display">
            {hero.title}
          </h1>
          <p className="t-body">
            {hero.intro[0]}
            <br />
            {hero.intro[1]}
          </p>
          <ButtonLink href={hero.cta.href} variant="accent">
            {hero.cta.label}
          </ButtonLink>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.heroCircle} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.heroTopo} src="/brand/topo-desktop.svg" alt="" width={220} height={150} />
          {/* Pastor recortado da hero do site comercial (Comercial-Atitude) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.heroPastor} src="/brand/pastor-hero.webp" alt="" width={771} height={1000} fetchPriority="high" />
        </div>
      </div>
    </section>
  )
}
