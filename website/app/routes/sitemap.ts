import { siteUrl } from '@/lib/shared';
import { source } from '@/lib/source';

export function loader() {
  const urls = ['/', ...source.getPages().map((page) => `${page.url}/`)];
  const entries = urls.map((url) => `  <url><loc>${siteUrl}${url}</loc></url>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
