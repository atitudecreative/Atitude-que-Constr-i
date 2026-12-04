import { footer } from '@/content/landing'
import { Logo } from '@/components/ui/Logo'
import { TornEdge } from './TornEdge'
import styles from './landing.module.css'

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={styles.footerLink} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export function SiteFooter() {
  return (
    <footer className={`${styles.footer} ${styles.grain}`}>
      <TornEdge side="top" flip className={styles.footerTorn} />
      <div className={`${styles.inner} ${styles.footerContent}`}>
        <div className={styles.footerBrand}>
          <div className={styles.badge}>
            <Logo className={styles.badgeLogo} />
          </div>
          <address className={`${styles.footerAddress} t-ui`}>
            <strong className={styles.footerChurch}>{footer.church}</strong>
            {footer.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <a className={styles.footerLink} href={footer.phone.href}>
              {footer.phone.label}
            </a>
            <ExternalLink href={footer.whatsapp.href}>{footer.whatsapp.label}</ExternalLink>
          </address>
        </div>

        <nav className={styles.footerNav} aria-label="Links institucionais">
          {[...footer.columns, footer.social].map((column) => (
            <div key={column.title} className={styles.footerColumn}>
              <p className={`${styles.footerHeading} t-eyebrow`}>{column.title}</p>
              <ul className={`${styles.footerList} t-ui`}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <ExternalLink href={link.href}>{link.label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={styles.inner}>
        <p className={`${styles.footerCopyright} t-ui`}>{footer.copyright(new Date().getFullYear())}</p>
      </div>
    </footer>
  )
}
