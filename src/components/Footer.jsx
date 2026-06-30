import React from 'react';
import { Shield, Mail } from 'lucide-react';

const Footer = ({ setActiveTab }) => {
  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ marginTop: 'auto' }}>
      {/* Top Footer Section */}
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Brand Column */}
          <div className="footer-about">
            <div className="logo">
              <div className="logo-icon-container" style={{ width: '36px', height: '36px' }}>
                <Shield size={18} className="text-gold" />
              </div>
              <span className="logo-text">MSA</span>
            </div>
            <p className="footer-desc">
              Moganti Sundeep & Associates (MSA) is a professional firm of practicing Company Secretaries providing corporate governance, secretarial audits, and business advisory services.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="footer-link">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }} className="footer-link">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('services'); }} className="footer-link">
                  Services & Advisory
                </a>
              </li>
              <li>
                <a href="#calendar" onClick={(e) => { e.preventDefault(); handleNavClick('calendar'); }} className="footer-link">
                  Compliance Calendar
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }} className="footer-link">
                  Contact Office
                </a>
              </li>
            </ul>
          </div>

          {/* ICSI Disclaimer Column */}
          <div className="icsi-badge-container">
            <h4 className="footer-title">ICSI Compliance</h4>
            <div className="icsi-disclaimer-box">
              <strong>Disclaimer:</strong> This website is designed solely for informational purposes. Under the regulations of the Institute of Company Secretaries of India (ICSI), practicing Company Secretaries are restricted from advertising or soliciting work. No material displayed here constitutes formal legal advice.
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <div>
            &copy; {new Date().getFullYear()} Moganti Sundeep & Associates. All Rights Reserved. | Designed for csmoganti.co.in
          </div>
          
          <div className="social-icons">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="mailto:sundeep@csmoganti.co.in" className="social-icon" aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
