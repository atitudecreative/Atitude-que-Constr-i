import { anchors, hero } from '@/content/landing'
import { ButtonLink } from '@/components/ui/Button'
import { TornEdge } from './TornEdge'
import styles from './landing.module.css'

export function Hero() {
  return (
    <section id={anchors.top} className={`${styles.section} ${styles.hero}`} aria-labelledby="hero-title">
      {/* Fundo: degradê vermelho → laranja, logo gigante esmaecido e granulado */}
      <div className={styles.heroBackdrop} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.heroWatermark} src="/brand/logo-constroi.svg" alt="" width={250} height={139} />
        <div className={styles.heroGrain} />
      </div>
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
          <ButtonLink href={hero.cta.href} variant="light">
            {hero.cta.label}
          </ButtonLink>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          {/* Pastor recortado da hero do site comercial (Comercial-Atitude) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.heroPastor} src="/brand/pastor-hero.webp" alt="" width={771} height={1000} fetchPriority="high" />
        </div>
      </div>
      {/* Na frente do pastor: a borda creme cobre a base da foto e emenda na seção seguinte */}
      <TornEdge side="bottom" accent className={styles.heroTorn} />
    </section>
  )
}
