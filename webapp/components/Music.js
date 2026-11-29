'use client'
import { useEffect, useRef } from 'react'
import { attach } from '../lib/music'

// the one audio element, kept in the root layout so it survives page changes
export default function Music() {
  const ref = useRef(null)
  useEffect(() => attach(ref.current), [])
  return <audio ref={ref} preload="none" />
}
