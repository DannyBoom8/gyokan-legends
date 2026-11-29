'use client'
import { useSyncExternalStore } from 'react'
import { isOn, next, nowPlaying, setMusic, subscribe } from '../lib/music'

const CHOICES = [[true, 'Music'], [false, 'Off']]

export default function MusicToggle() {
  const on = useSyncExternalStore(subscribe, isOn, () => true)
  const track = useSyncExternalStore(subscribe, nowPlaying, () => null)
  const button = 'label !text-[0.75rem] py-2 transition-colors duration-150'
  return (
    <div>
      <div className="flex gap-1">
        <div role="radiogroup" aria-label="Background music" className="flex flex-1 bg-zinc-800 p-1">
          {CHOICES.map(([value, label]) => (
            <button key={label} role="radio" aria-checked={on === value} onClick={() => setMusic(value)}
              className={`${button} flex-1 ${on === value ? 'bg-amber-500 text-on-accent' : 'text-zinc-500'}`}>
              {label}
            </button>
          ))}
        </div>
        <button onClick={next} disabled={!on} aria-label="Next song" className={`${button} border-2 border-current/40 px-3 disabled:opacity-40`}>Next</button>
      </div>
      {on && track && <p className="muted text-xs truncate mt-1.5" title={`${track.title} by ${track.artist}`}>{track.title} · {track.artist}</p>}
    </div>
  )
}
