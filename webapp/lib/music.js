// Background music: one player for the whole app, so a song carries on between pages.
// The mp3s are in public/music/, which is not in git (see README).
export const TRACKS = [
  [573645, 'Anime opening: emotional journey', 'Alex Morgan'],
  [583255, 'Cartoon fun', 'Alex Morgan'],
  [272123, 'Rocking the anime vibes', 'Astronaut12'],
  [244085, 'Rainberries', 'bluelike_u'],
  [246523, 'Since', 'bluelike_u'],
  [488522, 'Anime cyberpunk', 'HitsLab'],
  [361023, 'Blue bird-style anime theme', 'InfiniteNCSMusic'],
  [296537, 'Anime rock', 'JumpingBunny'],
  [379253, 'J-rock anime rock', 'JumpingBunny'],
  [471957, 'Headwind sensation', 'Kaazoom'],
  [295909, 'Anime', 'Kulakovka'],
  [261109, 'Epic anime rock with piano', 'Nick Panek'],
  [239882, 'Anime', 'puyopuyomegafan1234'],
  [242446, 'Anime piano intro', 'Sekuora'],
  [242497, 'Epic battle intro', 'Sekuora'],
  [242461, 'Epic orchestra intro', 'Sekuora'],
  [242439, 'Piano ending', 'Sekuora'],
  [285658, 'Upbeat anime background', 'SigmaMusicArt'],
  [358717, 'Anime movie instrumental', 'u_xg7ssi08yr'],
  [534203, 'Anime cyberpunk', 'Yevhen Astafiev'],
  [438116, 'Dreamy Japanese soundtrack', 'yulius2tudio'],
].map(([id, title, artist]) => ({ src: `/music/${id}.mp3`, title, artist }))

const KEY = 'gyokan-music' // 'off' once the player turns it off
const VOLUME = 0.5 // iPhones ignore this, so the files themselves are already quiet
let player = null
let queue = [] // songs left in this round
let current = null
let failed = 0
const listeners = new Set()
const notify = () => listeners.forEach(l => l())

// every song once in a random order; a new round never opens with the song that just played
export function newRound(tracks, last, random = Math.random) {
  const out = [...tracks]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  if (out.length > 1 && out[0] === last) out.push(out.shift())
  return out
}

export const isOn = () => {
  try { return localStorage.getItem(KEY) !== 'off' } catch { return true }
}
export const nowPlaying = () => current
export function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function load() {
  if (!queue.length) queue = newRound(TRACKS, current)
  current = queue.shift()
  player.src = current.src
  notify()
}

function play() {
  if (!player || !isOn() || document.hidden) return
  if (!current || player.error) load()
  player.play().catch(() => {}) // browsers refuse until the first tap or key press
}

export function next() {
  if (!player) return
  load()
  play()
}

export function setMusic(on) {
  try { localStorage.setItem(KEY, on ? 'on' : 'off') } catch {}
  failed = 0
  if (on) play()
  else player?.pause()
  notify()
}

// called once by <Music> with the page's audio element
export function attach(audio) {
  player = audio
  audio.volume = VOLUME
  const start = () => { if (audio.paused) play() }
  const visibility = () => document.hidden ? audio.pause() : play()
  const playing = () => { failed = 0 }
  const error = () => { if (++failed < 3) next() } // skip a bad file, but give up when offline
  const events = [[document, 'click', start, true], [document, 'keydown', start, true], [document, 'visibilitychange', visibility],
    [audio, 'ended', next], [audio, 'playing', playing], [audio, 'error', error]]
  events.forEach(([target, name, fn, capture]) => target.addEventListener(name, fn, capture))
  return () => events.forEach(([target, name, fn, capture]) => target.removeEventListener(name, fn, capture))
}
