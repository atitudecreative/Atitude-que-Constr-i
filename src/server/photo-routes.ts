import 'server-only'
import { requireUser } from './auth'
import { deletePhoto, getPhotos, MAX_PHOTO_BYTES, readPhoto, savePhoto, type PhotoCollection } from './campaign'
import { assertSameOrigin, errors, json, route } from './http'

type SlotCtx = { params: Promise<{ slot: string }> }

// Rotas iguais para cada coleção de fotos (terreno e carrossel da obra).
export function photoAdminRoutes(collection: PhotoCollection, basePath: string) {
  const GET = route(`GET ${basePath}`, async (request) => {
    await requireUser(request)
    return json(await getPhotos(collection))
  })

  // multipart/form-data: slot, altText, file (opcional quando só o texto muda).
  const POST = route(`POST ${basePath}`, async (request) => {
    assertSameOrigin(request)
    const user = await requireUser(request)
    const length = Number(request.headers.get('content-length') ?? 0)
    if (length > MAX_PHOTO_BYTES + 64 * 1024) throw errors.tooLarge('A foto deve ter até 5 MB.')
    if (!(request.headers.get('content-type') ?? '').includes('multipart/form-data')) throw errors.badRequest('Envie como formulário.')
    const form = await request.formData()
    const file = form.get('file')
    const upload = file instanceof File && file.size > 0 ? file : null
    return json(await savePhoto(form.get('slot'), upload, form.get('altText'), user.id, collection))
  })

  const DELETE = route<SlotCtx>(`DELETE ${basePath}/[slot]`, async (request, { params }) => {
    assertSameOrigin(request)
    const user = await requireUser(request)
    return json(await deletePhoto((await params).slot, user.id, collection))
  })

  return { GET, POST, DELETE }
}

export function photoMediaRoute(collection: PhotoCollection, path: string) {
  return route<SlotCtx>(`GET ${path}`, async (request, { params }) => {
    const { slot } = await params
    const photo = await readPhoto(slot, collection)
    if (!photo) throw errors.notFound()
    const etag = `"${photo.sha256}"`
    if (request.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers: { ETag: etag } })
    return new Response(new Uint8Array(photo.data), {
      headers: {
        'Content-Type': photo.mime_type,
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
        ETag: etag,
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'",
      },
    })
  })
}
