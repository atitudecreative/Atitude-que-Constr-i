import { anchors, hero } from '@/content/landing'
import { ButtonLink } from '@/components/ui/Button'
import styles from './landing.module.css'

// Bordas de "papel rasgado" na base da hero (traçado gerado; a camada creme emenda na seção seguinte).
const TORN_RED = 'M0 140 L0 59.6 L15 58.3 L21 61.4 L26 59.3 L34 59.8 L52 64.5 L67 65.8 L81 60.5 L94 68.8 L101 66.5 L114 69.1 L128 67.6 L134 58.7 L142 67.3 L159 66.2 L171 66.7 L178 69.5 L192 66.4 L202 69.8 L208 64.9 L225 66.6 L236 64.1 L253 68.0 L271 65.6 L285 66.7 L291 69.3 L303 72.4 L312 67.0 L330 64.7 L345 63.2 L355 61.2 L360 61.4 L376 60.7 L394 61.7 L405 61.4 L423 59.3 L439 58.1 L450 61.6 L457 54.7 L462 57.0 L471 54.7 L484 54.4 L491 56.5 L505 55.1 L517 56.2 L535 53.0 L546 49.9 L561 48.8 L569 48.5 L583 37.4 L589 51.1 L595 50.0 L602 47.6 L616 44.5 L634 44.2 L646 35.4 L656 44.8 L672 48.2 L685 40.0 L690 42.9 L705 43.0 L714 39.8 L724 41.3 L741 38.4 L755 40.4 L773 34.8 L784 38.9 L797 36.6 L802 38.9 L810 37.9 L822 38.7 L832 39.8 L840 32.9 L850 33.6 L864 38.7 L879 34.8 L897 37.6 L914 38.3 L921 36.2 L927 39.3 L938 36.9 L944 39.2 L951 33.8 L963 40.5 L981 39.5 L991 36.5 L996 35.6 L1011 37.0 L1018 40.0 L1036 38.8 L1049 40.3 L1058 43.3 L1063 46.5 L1075 45.3 L1088 44.2 L1101 42.8 L1114 42.9 L1121 48.1 L1128 45.1 L1144 49.6 L1157 50.4 L1163 47.3 L1168 52.9 L1181 48.0 L1187 51.8 L1200 54.1 L1209 53.5 L1221 54.9 L1234 58.8 L1243 59.8 L1251 59.8 L1257 56.6 L1272 59.9 L1289 56.7 L1305 61.9 L1314 64.4 L1322 71.5 L1329 66.2 L1336 64.3 L1347 62.0 L1357 60.5 L1367 64.7 L1372 63.6 L1381 74.8 L1398 63.5 L1404 69.6 L1413 68.3 L1431 70.1 L1440 67.1 L1440 140 Z'
const TORN_CREAM = 'M0 140 L0 101.7 L13 102.5 L19 100.2 L26 108.7 L41 98.1 L55 109.3 L67 96.5 L78 102.4 L85 95.9 L91 102.1 L98 96.4 L107 98.3 L119 97.4 L129 99.0 L134 93.3 L147 99.3 L155 98.6 L173 95.6 L186 96.1 L199 91.7 L207 91.5 L223 93.3 L233 94.5 L238 87.8 L247 92.7 L258 92.2 L267 89.8 L272 88.6 L284 84.7 L294 91.0 L302 84.0 L310 83.7 L322 84.7 L330 81.7 L336 83.0 L347 81.6 L355 81.7 L373 85.6 L389 85.2 L406 81.3 L413 80.8 L420 78.9 L433 82.6 L450 81.2 L467 80.8 L484 77.1 L501 83.0 L517 73.1 L532 79.0 L550 71.2 L563 81.3 L568 87.3 L581 77.3 L597 82.0 L603 82.9 L620 78.7 L632 81.0 L644 84.2 L649 82.3 L655 82.4 L670 83.8 L684 80.0 L696 81.4 L712 81.7 L728 84.5 L740 86.8 L753 83.4 L765 82.7 L783 87.1 L792 86.7 L800 89.3 L809 91.6 L827 90.4 L833 91.2 L845 89.7 L857 92.4 L873 89.6 L883 90.0 L893 95.0 L899 96.7 L904 96.7 L914 91.4 L932 96.1 L943 97.8 L952 93.7 L961 97.9 L970 97.0 L987 97.4 L992 100.7 L1005 99.5 L1010 102.4 L1024 101.8 L1033 100.3 L1046 98.3 L1056 99.8 L1072 105.2 L1087 100.5 L1102 102.0 L1109 99.9 L1126 103.3 L1136 106.9 L1143 103.9 L1150 98.0 L1159 105.9 L1164 105.6 L1175 105.6 L1184 98.9 L1194 101.4 L1209 106.0 L1215 102.4 L1226 104.9 L1235 106.3 L1240 101.2 L1257 106.3 L1271 110.7 L1289 103.1 L1301 100.8 L1308 100.0 L1314 105.3 L1329 104.2 L1335 106.8 L1343 105.5 L1350 101.9 L1361 101.9 L1367 98.9 L1375 99.2 L1389 95.8 L1401 97.2 L1419 100.6 L1427 96.3 L1440 96.8 L1440 140 Z'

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
      <svg className={styles.heroTorn} viewBox="0 0 1440 140" preserveAspectRatio="none" focusable="false" aria-hidden="true">
        <path className={styles.heroTornRed} d={TORN_RED} />
        <path className={styles.heroTornCream} d={TORN_CREAM} />
      </svg>
    </section>
  )
}
