import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShieldCheck, CheckSquare, Square, ExternalLink, Lock, User, Mail, Phone, Loader2 } from 'lucide-react'
import { supabase } from '../supabaseClient'
import './TermsModal.css'

// ⚠️ Replace these with your actual Razorpay Payment Link URLs
const RAZORPAY_LINKS = {
  starter: 'https://rzp.io/l/your-starter-link',
  advanced: 'https://rzp.io/l/your-advanced-link',
  pro: 'https://rzp.io/l/your-pro-link',
}

export default function TermsModal({ isOpen, onClose, plan, planName, planPrice }) {
  const [agreed, setAgreed] = useState(false)
  
  // High-conversion dual-step Modal state
  const [step, setStep] = useState('terms') // 'terms' | 'details'
  
  // Checkout Lead Data
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setAgreed(false)
      setStep('terms')
      setFormData({ name: '', email: '', phone: '' })
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const handleProceedToForm = () => {
    if (!agreed) return
    setStep('details')
  }

  const handleFinalCheckout = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // 1. Frictionless Capture: Silently inject lead data into Supabase
      const { error } = await supabase
        .from('leads')
        .insert([
          { 
            name: formData.name, 
            email: formData.email, 
            phone: formData.phone,
            plan_name: planName || 'Complete Framework',
            price_total: planPrice ? `₹${planPrice}` : '₹2588',
            status: 'checkout_redirected'
          }
        ])

      if (error) {
        console.error("Supabase insert failed. Redirecting anyway to maximize conversion.", error)
      }

    } catch (err) {
      console.error("Network error saving lead.", err)
    } finally {
      setIsSubmitting(false)
      
      // 2. Seamless URL Construction with Prefill Engine
      // By appending email & contact to a Razorpay Payment Link, Razorpay automatically handles pre-filling their frontend UI.
      const baseUrl = RAZORPAY_LINKS[plan] || RAZORPAY_LINKS.pro
      const prefillParams = new URLSearchParams()
      if (formData.email) prefillParams.append('email', formData.email)
      if (formData.phone) prefillParams.append('contact', formData.phone)
      
      // Some specialized static links use 'name' or 'customer_name' depending on the exact Razorpay Page schema type
      if (formData.name) {
        prefillParams.append('name', formData.name) // Legacy Link param
      }
      
      const finalUrl = `${baseUrl}?${prefillParams.toString()}`
      window.open(finalUrl, '_blank')
      onClose()
    }
  }

  const displayName = planName || 'Complete Framework'
  const displayPrice = planPrice ? `₹${planPrice}` : '₹2,588'

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="terms-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="terms-modal glass-card"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="terms-modal__header">
              <div className="terms-modal__header-left">
                <div className="terms-modal__icon-wrap">
                  <ShieldCheck size={20} className="terms-modal__header-icon" />
                </div>
                <h2>{step === 'terms' ? 'Enterprise Software License' : 'Finalize Secure Checkout'}</h2>
              </div>
              <button className="terms-modal__close" onClick={onClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="terms-modal__plan-tag">
              <span>Checkout: <strong>{displayName} — {displayPrice}</strong></span>
              <span className="terms-modal__payment-methods">
                <Lock size={14} className="text-emerald-600" />
                Secure Razorpay 256-bit SSL
              </span>
            </div>

            {/* STEP 1: TERMS */}
            {step === 'terms' && (
              <motion.div 
                key="terms"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="terms-modal__step-container"
              >
                <div className="terms-modal__content">
                  <p className="terms-modal__intro">
                    You are purchasing the complete, uncompiled source code for a powerful network administration framework. For your protection and ours, please review the standard licensing terms governing its deployment.
                  </p>
                  <div className="terms-modal__clause">
                    <h4>1. Ethical Deployment & Authorized Use</h4>
                    <p>This framework is architected strictly as an administrative tool. It must exclusively be deployed on hardware that you actively own, or endpoints for which you have explicit, documented written consent from the device's legal owner. Malicious or covert deployment is fundamentally prohibited.</p>
                  </div>
                  <div className="terms-modal__clause">
                    <h4>2. Single-Entity Commercial License</h4>
                    <p>Your purchase grants a single-developer lifetime license. You may heavily modify the source code for your proprietary infrastructure; however, you are strictly prohibited from open-sourcing, sub-licensing, redistributing, or reselling the base code to unauthorized third parties.</p>
                  </div>
                  <div className="terms-modal__clause">
                    <h4>3. Finality of Digital Provisioning</h4>
                    <p>Because you are being delivered completely uncompiled, high-value proprietary source files securely and instantaneously upon payment, <strong>all transactions are permanently final</strong>. It is technologically impossible to "return" raw source code. Please verify all technical requirements prior to finalizing checkout.</p>
                  </div>
                  <div className="terms-modal__clause">
                    <h4>4. Limited Liability & Indemnification</h4>
                    <p>The foundational software is provided standard "as-is" without warranty. The original framework developers assume absolutely <strong>zero liability</strong> for any data loss, compliance breaches, or infrastructural damage resulting from your final deployment environment. By purchasing, you assume full legal responsibility for your network operations.</p>
                  </div>
                </div>
                <div className="terms-modal__footer">
                  <label className="terms-modal__checkbox" onClick={() => setAgreed(!agreed)}>
                    {agreed ? <CheckSquare size={20} className="terms-modal__check-icon terms-modal__check-icon--checked" /> : <Square size={20} className="terms-modal__check-icon" />}
                    <span>I have read and agree to be legally bound by the <strong>Enterprise Software License</strong>.</span>
                  </label>
                  <button className={`btn-primary terms-modal__cta ${!agreed ? 'terms-modal__cta--disabled' : ''}`} onClick={handleProceedToForm} disabled={!agreed}>
                    <span>Proceed to Delivery Details</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: LEAD CAPTURE FORM (FRICTIONLESS) */}
            {step === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="terms-modal__step-container"
              >
                <form onSubmit={handleFinalCheckout} className="terms-modal__capture-form">
                  <div className="terms-modal__content">
                    <p className="terms-modal__intro form-intro">
                      Where should we send your source code? Enter your delivery details below to proceed to the secure payment gateway.
                    </p>
                    
                    <div className="form-group">
                      <label>Full Name</label>
                      <div className="input-with-icon">
                        <User size={18} className="input-icon" />
                        <input 
                          type="text" 
                          required 
                          placeholder="John Doe" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <div className="input-with-icon">
                        <Mail size={18} className="input-icon" />
                        <input 
                          type="email" 
                          required 
                          placeholder="john@company.com" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                      <span className="input-hint">The source code Zip file will be emailed here instantly.</span>
                    </div>

                    <div className="form-group">
                      <label>WhatsApp / Phone Number</label>
                      <div className="input-with-icon">
                        <Phone size={18} className="input-icon" />
                        <input 
                          type="tel" 
                          required 
                          placeholder="+91 98765 43210" 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>

                  </div>
                  
                  <div className="terms-modal__footer">
                    <button type="submit" className="btn-primary terms-modal__cta" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Securing Gateway...</span>
                        </>
                      ) : (
                        <>
                          <ExternalLink size={16} />
                          <span>Pay {displayPrice} Securely</span>
                        </>
                      )}
                    </button>
                    <button type="button" className="btn-secondary terms-modal__back" onClick={() => setStep('terms')}>
                      Back to Terms
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null
}
