import { useCallback, useEffect, useState } from 'react'
import flowerTop from './assets/flower-top.png'
import flowerBottom from './assets/flower-bottom.png'
import Loader from './components/Loader.jsx'
import Petals from './components/Petals.jsx'
import Reveal from './components/Reveal.jsx'
import Countdown from './components/Countdown.jsx'
import Rsvp from './components/Rsvp.jsx'
import Icon, { Divider } from './components/Icon.jsx'
import { WEDDING as W } from './config.js'

const addToCalendar = () => {
  const stamp = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '')
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//wedding//AR', 'BEGIN:VEVENT',
    'UID:ahmed-hagar-20270125', `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(W.date)}`, `DTEND:${stamp(W.end)}`,
    `SUMMARY:فرح ${W.groom.short} و${W.bride.short}`,
    `LOCATION:${W.hall.name} - ${W.hall.area}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'wedding.ics' })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function MapCard({ title, sub, address, query }) {
  const q = encodeURIComponent(query)
  return (
    <article className="card map-card">
      <iframe title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        src={`https://maps.google.com/maps?q=${q}&z=15&hl=ar&output=embed`} />
      <div className="map-body">
        <h3>{title}</h3>
        <p className="gold">{sub}</p>
        <p className="muted">{address}</p>
        <a className="btn outline" target="_blank" rel="noreferrer"
          href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}>
          <Icon name="nav" size={17} /> الاتجاهات عبر خرائط جوجل
        </a>
      </div>
    </article>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])

  useEffect(() => { document.body.style.overflow = ready ? '' : 'hidden' }, [ready])

  if (!ready) return <Loader onDone={done} />

  const info = [
    ['calendar', 'التاريخ', W.dayName, `${W.dayNum} ${W.monthYear}`],
    ['clock', 'الموعد', W.time, W.reception],
    ['pin', 'المكان', W.hall.name, W.hall.area],
    ['shirt', 'الزي', ...W.dress],
  ]

  return (
    <main className="page">
      <Petals />

      <header className="hero">
        <img className="flower flower-tr" src={flowerTop} alt="" />
        <img className="flower flower-bl" src={flowerBottom} alt="" />
        <div className="hero-body">
          <p className="with">مع أهليهم وذويهم</p>
          <h1><span>{W.groom.short}</span> <em>و</em> <span>{W.bride.short}</span></h1>
          <p className="full-names">{W.groom.full} <Icon name="heart" size={13} filled /> {W.bride.full}</p>
          <p className="invite">يتشرفان بدعوتكم لمشاركتهما فرحة العمر</p>
          <Divider />
          <Countdown />
          <p className="big-date">{W.dayName} <em>{W.dayNum}</em> {W.monthYear}</p>
        </div>
        <span className="scroll-hint" aria-hidden="true" />
      </header>

      <Reveal as="section" className="card info">
        {info.map(([icon, title, a, b]) => (
          <div className="info-item" key={title}>
            <span className="circle"><Icon name={icon} /></span>
            <h4>{title}</h4><p>{a}</p><p>{b}</p>
          </div>
        ))}
      </Reveal>

      <section className="wrap duo">
        <Reveal className="card story">
          <h2>قصتنا</h2>
          <Divider icon="gem" />
          <p>قلبان وحكاية حب واحدة… انضموا إلينا ونحن نبدأ معاً فصلنا الأجمل.</p>
          <Icon name="heart" size={28} filled className="beat" />
          <img className="corner" src={flowerBottom} alt="" />
        </Reveal>
        <Reveal className="card program" delay={120}>
          <h2>برنامج الفرح</h2>
          <Divider icon="gem" />
          <ol>
            {W.program.map((s) => (
              <li key={s.title}>
                <span className="circle"><Icon name={s.icon} /></span>
                <div><h4>{s.title}</h4><b>{s.time}</b><small>{s.note}</small></div>
              </li>
            ))}
          </ol>
          <button className="btn blush" onClick={addToCalendar}><Icon name="calendarPlus" size={19} /> أضف إلى التقويم</button>
        </Reveal>
      </section>

      <Reveal as="section" className="wrap">
        <h2>أماكن الفرح على الخريطة</h2>
        <Divider icon="pin" />
        <div className="maps">
          <MapCard title="قاعة الفرح" sub={`العقد والحفل – ${W.time}`}
            address={`${W.hall.name} – ${W.hall.area}`} query={W.hall.mapQuery} />
          <MapCard title="مكان جلسة التصوير" sub="٤:٣٠ عصراً – قبل العقد"
            address={`${W.photo.place} – جلسة التصوير – تبدأ ٤:٣٠ عصراً`} query={W.photo.mapQuery} />
        </div>
      </Reveal>

      <section className="wrap closing">
        <Reveal className="card waiting">
          <h2>ننتظركم بحب</h2>
          <p>حضوركم هو أجمل هدية… شاركونا لحظات لن تُنسى، وكونوا شهوداً على بداية حكايتنا.</p>
          <div className="hearts">
            {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ animationDelay: `${i * 0.18}s` }}><Icon name="heart" filled size={22} /></span>)}
          </div>
        </Reveal>
        <Reveal delay={120}><Rsvp /></Reveal>
      </section>

      <Reveal as="footer">
        <img src={flowerTop} alt="" />
        <Divider />
        <p>شكراً لكونكم جزءاً من يومنا المميز</p>
        <h3>{W.groom.short} و{W.bride.short}</h3>
      </Reveal>
    </main>
  )
}
