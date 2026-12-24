import flowerTop from '../assets/flower-top.png'
import flowerBottom from '../assets/flower-bottom.png'
import { Divider } from './Icon.jsx'
import { WEDDING } from '../config.js'

export default function Gate({ onEnter }) {
  return (
    <button type="button" className="loader gate" onClick={onEnter}>
      <img className="flower flower-tr" src={flowerTop} alt="" />
      <img className="flower flower-bl" src={flowerBottom} alt="" />
      <span className="loader-body">
        <span className="gate-names">{WEDDING.groom.short} و {WEDDING.bride.short}</span>
        <Divider />
        <span className="gate-hint">المس الشاشة للدخول</span>
      </span>
    </button>
  )
}