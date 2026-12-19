export const siteName = 'vid-frame'
export const siteTitle = 'Video Frame Extractor – Extract Screenshots from Video | vid-frame'
export const siteDescription = 'Extract frames from video files in your browser. Download screenshots as PNG, JPEG, WebP, or ZIP, or export a timestamped storyboard as a single PNG.'
export function siteUrl(): URL | undefined {
  const value = process.env.SITE_URL?.trim()
  if (!value) return undefined
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('SITE_URL must be an HTTPS origin without a path.')
  return url
}
