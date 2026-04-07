import { TerminalSquare } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <TerminalSquare size={24} className="footer__logo-icon" />
              <span>RemoteApp</span>
            </a>
            <p className="footer__desc">
              The ultimate source code toolkit for remote Android device management.
            </p>
          </div>
          <div className="footer__links">
            <div className="footer__group">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#architecture">Architecture</a></li>
                <li><a href="#pricing">Pricing</a></li>
              </ul>
            </div>
            <div className="footer__group">
              <h4>Legal</h4>
              <ul>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>End User License</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} RemoteApp Protocol. All rights reserved.</p>
          <div className="footer__disclaimer">
            <span className="warning">WARNING:</span> This code is strictly for educational purposes, authorized penetration testing, and legal remote administration. The authors are not responsible for unauthorized or malicious use.
          </div>
        </div>
      </div>
    </footer>
  )
}
