import { siteDescription, siteUrl } from '../../lib/site'

export const dynamic = 'force-static'

export function GET() {
  const origin = siteUrl()
  if (!origin) return new Response(null, { status: 404 })

  return new Response([
    '# Vidframe',
    '',
    `> ${siteDescription}`,
    '',
    'Video files are processed locally in the browser. Choose a clip range and sampling interval to extract frames or create a timestamped storyboard.',
    '',
    '## Official tool',
    '',
    `- [Vidframe](${origin.href}): Extract and download frames as PNG, JPEG, WebP, or ZIP, or export a storyboard as PNG.`,
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
