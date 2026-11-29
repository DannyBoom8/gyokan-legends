// node lib/music.test.mjs
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { TRACKS, newRound } from './music.js'
import worker from '../worker.js'

// every listed song is here to be deployed (they are not in git)
for (const t of TRACKS) assert.ok(existsSync(new URL(`../public${t.src}`, import.meta.url)), `missing ${t.src}`)
assert.equal(new Set(TRACKS.map(t => t.src)).size, TRACKS.length)

// a round plays every song once and never repeats the one just heard
for (const roll of [0, 0.3, 0.7, 0.999]) {
  const round = newRound(TRACKS, TRACKS[0], () => roll)
  assert.equal(new Set(round).size, TRACKS.length)
  assert.notEqual(round[0], TRACKS[0])
}

// range requests, which iPhones need
const env = { ASSETS: { fetch: async () => new Response('0123456789', { headers: { 'Content-Type': 'audio/mpeg' } }) } }
const get = async (range) => {
  const res = await worker.fetch(new Request('https://x/music/a.mp3', { headers: range ? { range } : {} }), env)
  return [res.status, res.headers.get('content-range'), await res.text()]
}
assert.deepEqual(await get(), [200, null, '0123456789'])
assert.deepEqual(await get('bytes=0-1'), [206, 'bytes 0-1/10', '01'])
assert.deepEqual(await get('bytes=4-'), [206, 'bytes 4-9/10', '456789'])
assert.deepEqual(await get('bytes=-3'), [206, 'bytes 7-9/10', '789'])
assert.deepEqual(await get('bytes=8-99'), [206, 'bytes 8-9/10', '89'])
assert.deepEqual(await get('bytes=10-'), [416, 'bytes */10', ''])
assert.deepEqual(await get('bytes=-'), [200, null, '0123456789'])
console.log('all music checks passed')
