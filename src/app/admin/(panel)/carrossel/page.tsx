import { GalleryManager } from '@/components/admin/GalleryManager'
import styles from '@/components/admin/admin.module.css'
import { getPhotos } from '@/server/campaign'

export default async function CarouselPage() {
  const photos = await getPhotos('obra')
  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className="t-heading-sm">Fotos da obra</h1>
        <p className={styles.muted}>
          Carrossel da seção “Cada parte ajuda a levantar essa promessa”. Até 10 fotos, exibidas na ordem das posições. Posições vazias
          são puladas.
        </p>
      </div>
      <GalleryManager initial={photos} endpoint="/api/admin/carousel" hint="Proporção recomendada: 16:9 (ex.: 1600 × 900)." />
    </>
  )
}
