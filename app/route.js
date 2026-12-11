import { homeHtml } from '../lib/home-html.js'

export const dynamic = 'force-static'

export function GET() {
  return new Response(homeHtml, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  })
}
