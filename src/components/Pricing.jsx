import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Check, ShieldCheck, Star, Sparkles, Zap, Server, Monitor, AppWindow, Shield, Clock
} from 'lucide-react'
import TermsModal from './TermsModal'
import './Pricing.css'

/* ── Feature data mapped from actual dashboard pages ── */
const allFeatures = [
  { id: 'client-src',     Icon: Monitor,         text: 'Full Android Administration Client Source' },
  { id: 'gateway-src',    Icon: Server,          text: 'High-Performance Node.js WebSocket Gateway' },
  { id: 'dash-src',       Icon: AppWindow,       text: 'React Web Dashboard Source Code' },
  { id: 'advance-feats',  Icon: Zap,             text: '25+ Advanced Features (Camera, Screen, Audio, Files)' },
  { id: 'defense-mods',   Icon: Shield,          text: 'Unblockable Connection & Self-Defense Modules' },
]

/* Razorpay international: 3% + 18% GST on fee = ~3.54% */
const RAZORPAY_RATE = 0.0354
const calcFee = (base) => Math.ceil(base * RAZORPAY_RATE)
const fmt = (n) => n.toLocaleString('en-IN')

const plan = {
  name: 'Complete Framework',
  originalPrice: 5000,
  basePrice: 2499,
  badge: 'LAUNCH SPECIAL',
  planKey: 'pro',
  extraLines: [
    'Complete setup documentation',
    'Step-by-step video tutorial',
    'All upcoming feature updates',
    'Priority email support',
  ],
  cta: 'Claim 50% Off Access',
  platformFee: calcFee(2499),
  total: 2499 + calcFee(2499),
}

// Calculate seconds until midnight in the user's local timezone
const calculateTimeLeft = () => {
  const now = new Date()
  const midnight = new Date()
  midnight.setHours(23, 59, 59, 999)
  const difference = midnight - now

  let hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
  let minutes = Math.floor((difference / 1000 / 60) % 60)
  let seconds = Math.floor((difference / 1000) % 60)

  return `${hours.toString().padStart(2, '0')}H : ${minutes.toString().padStart(2, '0')}M : ${seconds.toString().padStart(2, '0')}S`
}

export default function Pricing() {
  const [termsOpen, setTermsOpen] = useState(false)
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleCTAClick = () => {
    setTermsOpen(true)
  }

  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Lifetime Access</span>
          <h2 className="section-title">Get the Source Code.</h2>
          <p className="section-subtitle mx-auto">
            One-time purchase, lifetime deployment. Secure the framework today at half price.
          </p>
        </motion.div>

        <div className="pricing-card-wrapper">
          <motion.div
            className="pricing-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Sleek Top Banner Timer */}
            <div className="pricing-timer-banner">
              <Clock size={14} className="timer-pulse" />
              <span>Offer expires strictly at midnight: <strong>{timeLeft}</strong></span>
            </div>
            
            <div className="pricing-card__inner">
              <div className="pricing-card__header">
                <div className="pricing-card__title-row">
                  <h3 className="pricing-card__name">{plan.name}</h3>
                  <div className="pricing-card__badge-subtle">
                    <Star size={10} fill="currentColor" /> {plan.badge}
                  </div>
                </div>
                
                <div className="pricing-card__price-container">
                  <div className="pricing-card__price-row">
                    <span className="pricing-card__currency">₹</span>
                    <span className="pricing-card__main-price">{fmt(plan.total)}</span>
                    <span className="pricing-card__original-price">₹{fmt(plan.originalPrice)}</span>
                  </div>
                </div>

                <div className="pricing-card__breakdown">
                  Includes ₹{fmt(plan.basePrice)} base + ₹{fmt(plan.platformFee)} platform fee
                </div>
              </div>

              <ul className="pricing-card__features">
                {/* Included features with icons */}
                {allFeatures.map(f => (
                  <li key={f.id}>
                    <span className="pricing-card__check">
                      <f.Icon size={16} strokeWidth={2} />
                    </span>
                    {f.text}
                  </li>
                ))}

                <div className="pricing-divider"></div>

                {/* Extra lines (docs, support, etc.) */}
                {plan.extraLines.map((line, i) => (
                  <li key={`extra-${i}`}>
                    <span className="pricing-card__check">
                      <Check size={16} strokeWidth={3} />
                    </span>
                    {line.includes('updates') ? <strong>{line}</strong> : line}
                  </li>
                ))}
              </ul>

              <button className="btn-primary pricing-card__cta" onClick={handleCTAClick}>
                <Sparkles size={16} /> {plan.cta}
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="pricing__guarantee"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <ShieldCheck size={28} className="pricing__guarantee-icon" />
          <div>
            <strong>Automated Secure Delivery</strong>
            <p>Pay securely via Razorpay (UPI, Cards, Netbanking). Complete source code is delivered instantly upon successful payment.</p>
          </div>
        </motion.div>

      </div>

      <TermsModal
        isOpen={termsOpen}
        onClose={() => setTermsOpen(false)}
        plan={plan.planKey}
        planName={plan.name}
        planPrice={fmt(plan.total)}
      />
    </section>
  )
}
