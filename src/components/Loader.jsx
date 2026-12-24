import { useEffect, useMemo, useState } from 'react'
import flowerTop from '../assets/flower-top.png'
import flowerBottom from '../assets/flower-bottom.png'
import { Divider } from './Icon.jsx'
import { WEDDING } from '../config.js'

const LINES = [
  '﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا',
  'لِتَسْكُنُوا إِلَيْهَا﴾',
  '﴿وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً﴾',
]

// توقيت كل كلمة حسب طولها (بدون حساب التشكيل)
function buildScript(speed) {
  let at = 900
  const lines = LINES.map((line) => {
    const words = line.split(' ').map((text) => {
      const letters = text.replace(/[\u064B-\u065F\u0670﴿﴾]/g, '').length
      const word = { text, delay: at, dur: (220 + letters * 90) * speed }
      at += word.dur
      return word
    })
    at += 250 * speed // وقفة بين السطور
    return words
  })
  return { lines, end: at }
}

export default function Loader({ onDone }) {
  const [start, setStart] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const script = useMemo(() => buildScript(WEDDING.writingSpeed ?? 0.75), [])

  // لا تبدأ الكتابة قبل تحميل الخط (بحد أقصى ٢.٥ ثانية)
  useEffect(() => {
    let alive = true
    const fonts = document.fonts
      ? Promise.all([document.fonts.load('32px Amiri', 'بسم'), document.fonts.load('24px "Aref Ruqaa"', 'بسم')])
      : Promise.resolve()
    const limit = new Promise((r) => setTimeout(r, 2500))
    Promise.race([fonts, limit]).catch(() => {}).then(() => alive && setStart(true))
    return () => { alive = false }
  }, [])

  // تفتح الصفحة الرئيسية بمجرد انتهاء كتابة الآية
  useEffect(() => {
    if (!start) return
    const fade = setTimeout(() => setLeaving(true), script.end + 900)
    const done = setTimeout(onDone, script.end + 1700)
    return () => { clearTimeout(fade); clearTimeout(done) }
  }, [start, script, onDone])

  return (
    <div className={`loader ${leaving ? 'leaving' : ''}`}>
      <img className="flower flower-tr" src={flowerTop} alt="" />
      <img className="flower flower-bl" src={flowerBottom} alt="" />
      {start && (
        <div className="loader-body">
          <p className="bismillah rise" style={{ '--d': '.1s' }}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <div className="rise" style={{ '--d': '.4s' }}><Divider icon="sparkles" /></div>
          {script.lines.map((words, i) => (
            <p className="ayah" key={i}>
              {words.map((w, j) => (
                <span key={j}>
                  <span className="word" style={{ animationDelay: `${w.delay}ms`, animationDuration: `${w.dur}ms` }}>
                    {w.text}
                  </span>{' '}
                </span>
              ))}
            </p>
          ))}
          <p className="source rise" style={{ '--d': `${script.end}ms` }}>صدق الله العظيم – سورة الروم، الآية ٢١</p>
          <div className="spinner rise" style={{ '--d': '.6s' }} role="status" aria-label="جارٍ تحميل الدعوة">
            <span className="ring" /><span className="ring ring-2" />
            <span className="spin-heart">♥</span>
          </div>
        </div>
      )}
    </div>
  )
}