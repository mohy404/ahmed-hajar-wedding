import { useEffect, useRef, useState } from 'react'
import { WEDDING } from '../config.js'

export default function Music() {
  const audio = useRef(null)
  const stopped = useRef(false) // المستخدم أوقفها بنفسه
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    const el = audio.current
    if (!el) return
    el.volume = 0.55

    const tryPlay = () => el.play().then(
      () => setBlocked(false),
      (e) => { if (e.name === 'NotAllowedError') setBlocked(true) },
    )
    // لو المتصفح منع التشغيل التلقائي: تبدأ مع أول لمسة أو ضغطة
    const unlock = (e) => {
      if (stopped.current || !el.paused || e.target.closest?.('.music-btn')) return
      tryPlay()
    }
    const events = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']
    events.forEach((n) => window.addEventListener(n, unlock))
    tryPlay()
    return () => events.forEach((n) => window.removeEventListener(n, unlock))
  }, [])

  const toggle = () => {
    const el = audio.current
    if (el.paused) {
      stopped.current = false
      el.play().then(() => setBlocked(false), () => {})
    } else {
      stopped.current = true
      el.pause()
    }
  }

  if (missing) return null

  return (
    <>
      <audio ref={audio} src={WEDDING.music} loop autoPlay playsInline preload="auto"
        onPlay={() => { setPlaying(true); setBlocked(false) }}
        onPause={() => setPlaying(false)}
        onError={() => setMissing(true)} />
      {blocked && !playing && <span className="music-hint">المس الشاشة لتشغيل الموسيقى</span>}
      <button type="button" className={`music-btn ${playing ? 'on' : ''}`} onClick={toggle}
        aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'} aria-pressed={playing}>
        <i /><i /><i /><i />
      </button>
    </>
  )
}