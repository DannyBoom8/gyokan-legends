// Only /music/* comes through here (wrangler.jsonc); everything else is served straight from the assets.
// Static assets answer a Range request with the whole file, and iPhones will not play audio that way.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request)
    const [, from, to] = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '') || []
    if (request.method !== 'GET' || res.status !== 200 || (!from && !to)) return res
    const body = await res.arrayBuffer()
    const size = body.byteLength
    // "bytes=-500" asks for the last 500
    const start = from ? Number(from) : Math.max(0, size - Number(to))
    const end = from && to ? Math.min(Number(to), size - 1) : size - 1
    const headers = new Headers(res.headers)
    headers.set('Accept-Ranges', 'bytes')
    if (start > end) {
      headers.set('Content-Range', `bytes */${size}`)
      headers.delete('Content-Length')
      return new Response(null, { status: 416, headers })
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`)
    headers.set('Content-Length', String(end - start + 1))
    return new Response(body.slice(start, end + 1), { status: 206, headers })
  },
}
