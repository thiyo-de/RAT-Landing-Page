import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'
import './FAQ.css'

const faqs = [
  {
    question: 'How do I bypass the Play Protect warning?',
    answer: 'The Android client source uses standard Android SDKs. If you sign the compiled APK with a fresh keystore, Google Play Protect usually accepts it for private side-loading without flags.'
  },
  {
    question: 'Is real-time voice and video strictly P2P?',
    answer: 'No. To ensure connectivity across NAT and mobile networks, all streams route via WebSockets through your Node.js server. This provides extreme reliability and allows server-side recording if needed.'
  },
  {
    question: 'Do I get updates when new features are released?',
    answer: 'Yes! The single Lifetime Access plan includes all future source code updates. They will be distributed directly to you via email or a secure download dashboard.'
  },
  {
    question: 'Is root access required for all features?',
    answer: 'No. 90% of features (Camera, Screen, Audio, Files, Location, Contacts) run purely on Accessibility Services and standard permissions. Root is only required for true silent app installation and complete reboot survival.'
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label"><HelpCircle size={14}/> Support</span>
          <h2 className="section-title">Common Questions.</h2>
        </motion.div>

        <div className="faq__list">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i} 
              className={`faq__item glass-card ${openIndex === i ? 'faq__item--open' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            >
              <div className="faq__header">
                <span className="faq__question">{faq.question}</span>
                <span className="faq__icon">
                  {openIndex === i ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </div>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    className="faq__body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="faq__answer">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
