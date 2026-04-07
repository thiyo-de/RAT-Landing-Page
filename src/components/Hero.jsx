import { motion } from 'framer-motion'
import { ShieldCheck, ArrowRight, Code2 } from 'lucide-react'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__container">
        
        {/* Left Side: Professional SaaS Copy */}
        <motion.div 
          className="hero__content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div 
            className="hero__badge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <ShieldCheck size={14} className="hero__badge-icon" />
            <span>V2.0 Framework Released</span>
          </motion.div>

          <h1 className="hero__title">
            Enterprise-Grade 
            <span className="text-gradient"> Android Management.</span>
          </h1>
          
          <p className="hero__desc">
            Acquire the complete source code for a production-ready remote administration framework. Built on high-performance Node.js WebSockets and React. 
          </p>

          <div className="hero__actions">
            <a href="#pricing" className="btn-primary hero__btn">
              Get Full Source Code <ArrowRight size={18} />
            </a>
            <a href="#architecture" className="btn-secondary hero__btn">
              <Code2 size={18} /> View Architecture
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__meta-item">✔ End-to-End Encryption</span>
            <span className="hero__meta-item">✔ 100% Native Architecture</span>
          </div>
        </motion.div>

        {/* Right Side: Clean API Mockup */}
        <motion.div 
          className="hero__visual"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <div className="code-window glass-card">
            <div className="code-window__header">
              <div className="code-window__dots">
                <span></span><span></span><span></span>
              </div>
              <div className="code-window__title">Connection Handler</div>
            </div>
            <div className="code-window__body">
              <code>
                <span className="keyword">async function</span> <span className="func">authenticateDevice</span>(req) {"{\n"}
                {"  "}try {"{\n"}
                {"    "}<span className="keyword">const</span> token = req.headers.<span className="prop">authorization</span>;{"\n"}
                {"    "}<span className="keyword">const</span> device = <span className="keyword">await</span> PayloadService.<span className="func">verify</span>(token);{"\n\n"}
                {"    "}<span className="keyword">if</span> (device.isVerified) {"{\n"}
                {"      "}Dashboard.<span className="func">emit</span>(<span className="string">'device_connected'</span>, device.id);{"\n"}
                {"      "}<span className="keyword">return</span> <span className="string">'Connection Established'</span>;{"\n"}
                {"    "}{"}\n"}
                {"  "}{"} "}catch (error) {"{\n"}
                {"    "}<span className="keyword">throw new</span> <span className="func">AuthError</span>(<span className="string">'Invalid Handshake'</span>);{"\n"}
                {"  "}{"}\n"}
                {"}"}
              </code>
            </div>
            {/* Soft Shadow Base */}
            <div className="code-window__shadow"></div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
