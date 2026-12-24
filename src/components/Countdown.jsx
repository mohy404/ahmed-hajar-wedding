import { Fragment, useEffect, useState } from 'react'
import { WEDDING } from '../config.js'

const left = () => {
  const s = Math.max(0, Math.floor((new Date(WEDDING.date) - Date.now()) / 1000))
  return { total: s, units: [
    ['يوم', Math.floor(s / 86400)], ['ساعة', Math.floor(s / 3600) % 24],
    ['دقيقة', Math.floor(s / 60) % 60], ['ثانية', s % 60],
  ] }
}

export default function Countdown() {
  const [t, setT] = useState(left)
  useEffect(() => {
    const id = setInterval(() => setT(left()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!t.total) return <p className="count-title">اليوم فرحنا… أهلاً بكم 🤍</p>
  return (
    <>
      <p className="count-title">لم يتبقَّ على يومنا الكبير سوى</p>
      <div className="countdown">
        {t.units.map(([label, value], i) => (
          <Fragment key={label}>
            {i > 0 && <span className="colon">:</span>}
            <div className="unit">
              <b key={value} className="tick">{String(value).padStart(2, '0')}</b>
              <small>{label}</small>
            </div>
          </Fragment>
        ))}
      </div>
    </>
  )
}
