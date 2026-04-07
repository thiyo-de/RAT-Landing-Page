import { motion } from 'framer-motion'
import { 
  Monitor, Mic, MapPin, KeyRound, ShieldOff, FolderOpen, 
  TerminalSquare, Box, Smartphone, Battery, Activity, Users,
  AppWindow, Radio, BellOff, EyeOff, CalendarClock, ShieldAlert,
  Phone, Video, Cpu
} from 'lucide-react'
import './Features.css'

const featureCategories = [
  {
    category: "Media & Streaming",
    items: [
      { id: 1, title: "Binary Screen Telemetry", desc: "Live zero-latency desktop viewing utilizing raw binary WebSockets.", icon: Monitor },
      { id: 2, title: "Dual Camera Streams", desc: "Access front and rear lenses anonymously with instant snapshot capabilities.", icon: Video },
      { id: 3, title: "Audio Surveillance", desc: "Live microphone relay. Listen to environmental audio in real time.", icon: Mic },
      { id: 4, title: "WebRTC Audio Tunneling", desc: "Two-way walkie-talkie communication leveraging native browser WebRTC.", icon: Radio },
      { id: 5, title: "Remote Media Playback", desc: "Force media playback directly on the end-user's locked screen.", icon: Smartphone },
    ]
  },
  {
    category: "System Administration",
    items: [
      { id: 6, title: "Advanced File Manager", desc: "Full filesystem access. Securely browse, upload, and download internal app files.", icon: FolderOpen },
      { id: 7, title: "Native Shell Interpreter", desc: "Execute Unix shell commands locally and read exact STDOUT from the dashboard.", icon: TerminalSquare },
      { id: 8, title: "Package Management", desc: "Enumerate all installed system packages. Rapidly launch or queue uninstalls.", icon: AppWindow },
      { id: 9, title: "Contacts & Call Syncing", desc: "Retrieve active logs, address books, and initiate remote dial commands.", icon: Phone },
      { id: 10, title: "Smart UI Automation", desc: "Send automated taps, swipes, and structural UI interactions via Accessibility.", icon: Activity },
    ]
  },
  {
    category: "Security & Persistence",
    items: [
      { id: 11, title: "App Info Isolation", desc: "Intercept uninstallation attempts by automatically restricting the Android Settings flow.", icon: ShieldAlert },
      { id: 12, title: "Ghost Execution (Camo)", desc: "Dynamically camouflage the launcher icon or remove the app from the drawer entirely.", icon: EyeOff },
      { id: 13, title: "Local Keylogger", desc: "Cache every keystroke and UI tap event securely to an offline internal database.", icon: KeyRound },
      { id: 14, title: "FCM Push Wakeup", desc: "Bypass strictly enforced Android Doze restrictions via Firebase Cloud Messaging tokens.", icon: ShieldOff },
      { id: 15, title: "Admin Kill Switch", desc: "Emergency protocol to instantly terminate services and wipe sensitive local caches.", icon: Battery },
    ]
  },
  {
    category: "Sensors & Telemetry",
    items: [
      { id: 16, title: "GPS Triangulation", desc: "Plot precise high-accuracy lat/long coordinates instantly on an interactive live map.", icon: MapPin },
      { id: 17, title: "Notification Mirroring", desc: "Intercept, sniff, and log every notification posted on the device's main status bar.", icon: BellOff },
      { id: 18, title: "Hardware Matrix", desc: "Stream live metrics including RAM usage, battery levels, network strength, and CPU.", icon: Cpu },
      { id: 19, title: "Scheduled Cron Tasks", desc: "Queue asynchronous commands that are guaranteed execution upon next device unlock.", icon: CalendarClock },
      { id: 20, title: "Text-to-Speech Engine", desc: "Leverage standard Android TTS libraries to synthesize explicit dashboard messages.", icon: Users },
    ]
  }
]

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label"><Box size={14}/> Architecture Capablities</span>
          <h2 className="section-title">20 Core System Modules.</h2>
          <p className="section-subtitle mx-auto" style={{ maxWidth: '800px' }}>
            Built for extreme reliability and depth. Explore the precise administrative capabilities integrated directly into the foundational source files.
          </p>
        </motion.div>

        <div className="features-wrapper">
          {featureCategories.map((categoryGroup, catIndex) => (
            <div key={catIndex} className="feature-category">
              <motion.div 
                className="feature-category__header"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4 }}
              >
                <h3>{categoryGroup.category}</h3>
                <div className="feature-category__line"></div>
              </motion.div>

              <div className="feature-grid">
                {categoryGroup.items.map((card, i) => (
                  <motion.div
                    key={card.id}
                    className="feature-card glass-card"
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10px' }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <div className="feature-card__icon-wrap">
                      <card.icon size={20} strokeWidth={2.5} className="feature-card__icon" />
                    </div>
                    <div className="feature-card__content">
                      <h4 className="feature-card__title">{card.title}</h4>
                      <p className="feature-card__desc">{card.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
