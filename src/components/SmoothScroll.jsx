import { useEffect } from 'react'

// تنعيم عجلة الماوس / التاتش باد. اللمس على الموبايل يظل بالتمرير الأصلي (ناعم أصلاً)
export default function SmoothScroll({ ease = 0.09 }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let target = window.scrollY
    let current = target
    let frame = 0
    let last = 0

    const stop = () => { cancelAnimationFrame(frame); frame = 0 }

    const step = (now) => {
      // نفس السرعة على شاشات 60Hz و 144Hz
      const k = 1 - Math.pow(1 - ease, Math.min(now - last, 64) / 16.7)
      last = now
      current += (target - current) * k
      const done = Math.abs(target - current) < 0.5
      window.scrollTo({ top: done ? target : current, behavior: 'instant' })
      frame = done ? 0 : requestAnimationFrame(step)
    }

    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      if (document.body.style.overflow === 'hidden') return // شاشة الآية
      e.preventDefault()
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (!frame) target = current = window.scrollY
      target = Math.max(0, Math.min(max, target + e.deltaY * unit))
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(step) }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    // لو المستخدم استخدم الكيبورد أو شريط التمرير أو اللمس نوقف التنعيم
    const cancel = ['keydown', 'pointerdown', 'touchstart']
    cancel.forEach((n) => window.addEventListener(n, stop, { passive: true }))
    return () => {
      stop()
      window.removeEventListener('wheel', onWheel)
      cancel.forEach((n) => window.removeEventListener(n, stop))
    }
  }, [ease])

  return null
}