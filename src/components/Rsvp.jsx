import { useEffect, useState } from 'react'
import Icon, { Divider } from './Icon.jsx'
import { WEDDING } from '../config.js'

const KEY = 'wedding-rsvp'
const ar = (n) => n.toLocaleString('ar-EG')
const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }

export default function Rsvp() {
  const { deadline, invited, confirmed, whatsapp } = WEDDING.rsvp
  const [answer, setAnswer] = useState(read)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 4500)
    return () => clearTimeout(id)
  }, [toast])

  const reply = (a) => {
    setAnswer(a)
    try { localStorage.setItem(KEY, a) } catch { /* وضع التصفح الخاص */ }
    setToast(a === 'yes' ? 'أهلاً وسهلاً بكم! ننتظركم بفارغ الصبر' : 'شكراً لإخبارنا، دعواتكم لنا')
    if (whatsapp) {
      const msg = a === 'yes' ? 'ألف مبروك! سأحضر الفرح بإذن الله' : 'ألف مبروك! أعتذر، لن أتمكن من الحضور'
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    }
  }

  return (
    <div className="rsvp">
      <Divider />
      <h3>نرجو تأكيد الحضور</h3>
      <p className="deadline">قبل {deadline}</p>
      <p>نتطلع للاحتفال معكم!</p>
      {answer ? (
        <>
          <div className="done" aria-live="polite">
            {answer === 'yes' ? 'تم تسجيل حضوركم – نراكم قريباً بإذن الله!' : 'وصلنا اعتذاركم – ستكونون في قلوبنا'}
          </div>
          <button className="link" onClick={() => { setAnswer(null); try { localStorage.removeItem(KEY) } catch { /* */ } }}>تغيير الرد</button>
        </>
      ) : (
        <>
          <button className="btn yes" onClick={() => reply('yes')}><Icon name="check" size={18} /> نعم، سأكون هناك!</button>
          <button className="btn no" onClick={() => reply('no')}><Icon name="x" size={18} /> أعتذر، لن أتمكن من الحضور</button>
        </>
      )}
      {invited != null && (
        <p className="guests"><b>{ar(invited)} ضيفاً مدعواً</b><br />{ar(confirmed + (answer === 'yes' ? 1 : 0))} أكدوا الحضور</p>
      )}
      {toast && <div className="toast" role="alert"><span><Icon name="check" size={12} /></span>{toast}</div>}
    </div>
  )
}
