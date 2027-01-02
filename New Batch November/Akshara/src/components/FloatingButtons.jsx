import { useEffect, useState } from 'react'
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from '../data/site'
import Icon from './Icons'

export function WhatsAppFloat() {
  const [showTip, setShowTip] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowTip(true), 2500)
    const t2 = setTimeout(() => setShowTip(false), 14000)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="whatsapp-float-wrap">
      {showTip ? (
        <span className="whatsapp-tip" role="status">
          Chat with us — get the product catalogue
        </span>
      ) : null}
      <a
        className="whatsapp-float"
        href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with AKSHARA NOVAA EXIM on WhatsApp"
      >
        <Icon name="whatsapp" size={28} />
      </a>
    </div>
  )
}

export function EnquiryBar({ count, onOpen }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (count === 0 || !visible) return null

  return (
    <button type="button" className="enquiry-bar" onClick={onOpen}>
      <Icon name="cart" size={18} />
      <span>
        <strong>{count} product{count === 1 ? '' : 's'} in enquiry list</strong>
        <small>Tap to review &amp; send enquiry</small>
      </span>
      <span className="count-badge">{count}</span>
    </button>
  )
}
