import { motion } from 'framer-motion'
import { Server, MonitorSmartphone, Smartphone, Database, Zap, Cog, Check } from 'lucide-react'
import './TechStack.css'

export default function TechStack() {
  return (
    <section className="section stack" id="stack">
      <div className="container">
        
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label"><Cog size={14}/> Complete Full-Stack Bundle</span>
          <h2 className="section-title">Operational Workflow Graph.</h2>
          <p className="section-subtitle mx-auto">
            See exactly how command telemetry flows from your browser down to the remote hardware without ever triggering local UI interruptions.
          </p>
        </motion.div>

        <div className="stripe-map-wrapper">
          <div className="stripe-map-layout">
            
            {/* Stage 1: Dashboard */}
            <motion.div 
              className="stripe-stage"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="stripe-node">
                <div className="stripe-node-icon"><MonitorSmartphone size={22} /></div>
                <h4>1. Command Center</h4>
              </div>
              
              <div className="stripe-details">
                <span className="stripe-badge">Vanilla JS Client</span>
                <p><strong>Action:</strong> Select active target, click "Stream Screen".</p>
                <ul className="stripe-list">
                  <li><Check size={14} className="stripe-check"/> Pure HTML5 Dashboard</li>
                  <li><Check size={14} className="stripe-check"/> Native WebCrypto Authentication</li>
                  <li><Check size={14} className="stripe-check"/> Socket.io WebSocket triggers</li>
                </ul>
              </div>
            </motion.div>

            {/* Path To Gateway */}
            <div className="stripe-path">
              <div className="stripe-packet-dot packet-forward"></div>
            </div>

            {/* Stage 2: Gateway Engine */}
            <motion.div 
              className="stripe-stage"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="stripe-node stripe-node--primary">
                <div className="stripe-node-icon"><Server size={22} /></div>
                <h4>2. Gateway Router</h4>
              </div>
              
              <div className="stripe-details">
                <span className="stripe-badge stripe-badge--blue">High-Speed Broker</span>
                <p><strong>Action:</strong> Receives your encrypted socket & maps to Device ID.</p>
                <ul className="stripe-list">
                  <li><Check size={14} className="stripe-check"/> Express REST built on Node.js</li>
                  <li><Check size={14} className="stripe-check"/> Buffer-Optimized Memory core</li>
                  <li><Check size={14} className="stripe-check"/> Supabase telemetry tracking</li>
                </ul>
              </div>
            </motion.div>

            {/* Path To Payload */}
            <div className="stripe-path">
              <div className="stripe-packet-dot packet-forward"></div>
              <div className="stripe-packet-dot packet-backward"></div>
            </div>

            {/* Stage 3: Target Execution */}
            <motion.div 
              className="stripe-stage"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="stripe-node">
                <div className="stripe-node-icon"><Smartphone size={22} /></div>
                <h4>3. Target Device</h4>
              </div>
              
              <div className="stripe-details">
                <span className="stripe-badge">Ghost Android Process</span>
                <p><strong>Action:</strong> Wakes silently in background, processes target telemetry.</p>
                <ul className="stripe-list">
                  <li><Check size={14} className="stripe-check"/> Kotlin Framework (API 34)</li>
                  <li><Check size={14} className="stripe-check"/> Deep Accessibility API hooks</li>
                  <li><Check size={14} className="stripe-check"/> Firebase Cloud Push Wakes</li>
                </ul>
              </div>
            </motion.div>

          </div>
        </div>

        {/* ── Architecture Rationale Explanation ── */}
        <motion.div 
          className="architecture-rationale"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="rationale-header">
            <h3>Why This Specific Tech Stack?</h3>
            <p>Engineered for maximum deployment flexibility and zero-overhead performance.</p>
          </div>
          <div className="bento-grid">
            
            {/* Box 1: Wide Node.js */}
            <div className="bento-card bento-card--node">
              <Server className="bento-ghost-icon" size={180} />
              <div className="bento-content">
                <span className="rationale-badge rationale-badge--blue">Backend</span>
                <h4>Node.js High-Concurrency</h4>
                <p>Node.js provides an unmatched asynchronous event loop, allowing this standalone Gateway to flawlessly tunnel thousands of concurrent WebSocket connection packets and Firebase Push Wakeups without dropping payload states or suffering heavy CPU threading load.</p>
              </div>
            </div>

            {/* Box 2: Tall HTML5 */}
            <div className="bento-card bento-card--html">
              <MonitorSmartphone className="bento-ghost-icon" size={240} />
              <div className="bento-content">
                <span className="rationale-badge" style={{color: '#ea580c', background: '#ffedd5'}}>Frontend</span>
                <h4>Pure Vanilla Dashboard</h4>
                <p>By bypassing heavy frameworks and using exclusively raw HTML5 and Vanilla JS, the command center requires absolutely <strong>zero build steps</strong>. Drag, drop, and host instantly on any static provider (Vercel, GitHub Pages, or basic Apache). It loads instantly and guarantees zero rendering lag when drawing raw binary video frames.</p>
              </div>
            </div>
            
            {/* Box 3: Wide Kotlin */}
            <div className="bento-card bento-card--kotlin">
              <Smartphone className="bento-ghost-icon" size={160} />
              <div className="bento-content">
                <span className="rationale-badge" style={{color: '#7c3aed', background: '#f3e8ff'}}>Payload</span>
                <h4>Native Kotlin Android Daemon</h4>
                <p>Instead of bulky cross-platform wrappers (like Flutter or React Native), the payload is written in pure Kotlin to securely interface directly with deep OS-level Accessibility APIs. This maximizes battery efficiency, evades background-execution throttling, and guarantees stealth persistence.</p>
              </div>
            </div>
            
          </div>
        </motion.div>

      </div>
    </section>
  )
}
