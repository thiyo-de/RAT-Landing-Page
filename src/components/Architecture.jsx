import { motion } from 'framer-motion'
import { Smartphone, Server, MonitorSmartphone, Share2, Layers } from 'lucide-react'
import './Architecture.css'

export default function Architecture() {
  return (
    <section className="section arch" id="architecture">
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label"><Layers size={14}/> Architecture</span>
          <h2 className="section-title">Reliable Data Channels.</h2>
          <p className="section-subtitle mx-auto">
            Our framework relies on a highly scalable Node.js intermediary maintaining steady WebSocket connections between the dashboard interface and the remote endpoint.
          </p>
        </motion.div>

        <div className="arch-flow">
          {/* Node 1: Android Client */}
          <motion.div 
            className="arch-node glass-card"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
          >
            <div className="arch-node__icon">
              <Smartphone size={32} />
            </div>
            <h4>Remote Endpoint</h4>
            <p>Android Base APK</p>
          </motion.div>

          {/* Flow Link 1 */}
          <div className="arch-link">
            <Share2 className="arch-link__icon" size={24} />
          </div>

          {/* Node 2: Server */}
          <motion.div 
            className="arch-node glass-card arch-node--center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.2 }}
          >
            <div className="arch-node__icon">
              <Server size={32} />
            </div>
            <h4>Node.js Gateway</h4>
            <p>WebSocket Broker</p>
          </motion.div>

          {/* Flow Link 2 */}
          <div className="arch-link">
            <Share2 className="arch-link__icon" size={24} />
          </div>

          {/* Node 3: Dashboard */}
          <motion.div 
            className="arch-node glass-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.4 }}
          >
            <div className="arch-node__icon">
              <MonitorSmartphone size={32} />
            </div>
            <h4>Web Dashboard</h4>
            <p>React + Vite Client</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
