import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'

const pages = ['', 'lab/', 'aws/', 'aws/services/', 'blog/', 'privacy/', 'terms/']

function url(site: URL, path: string, lastmod?: Date): string {
  const stamp = lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : ''

  return `  <url><loc>${new URL(path, site).href}</loc>${stamp}</url>`
}

export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection('blog')
  const services = await getCollection('aws')

  const urls = [
    ...pages.map((path) => url(site!, path)),
    ...posts.map((post) =>
      url(site!, `blog/${post.id}/`, post.data.updatedDate ?? post.data.publishDate),
    ),
    ...services.map((service) => url(site!, `aws/services/${service.id}/`)),
  ]

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
