import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ComplianceCalendar from './components/ComplianceCalendar';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Scale, Info } from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  // Check if visitor has accepted the ICSI disclaimer before
  useEffect(() => {
    const accepted = localStorage.getItem('icsi_disclaimer_accepted');
    if (!accepted) {
      setShowDisclaimer(true);
    }
  }, []);

  const handleAcceptDisclaimer = () => {
    localStorage.setItem('icsi_disclaimer_accepted', 'true');
    setShowDisclaimer(false);
  };

  // Scroll spy: Update Navbar active tab as sections scroll into view
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'calendar', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Triggers when section occupies the center of the viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <>
      {/* Sticky Navigation Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Single Page Sections */}
      <main>
        <Hero setActiveTab={setActiveTab} />
        <About />
        <Services />
        <ComplianceCalendar />
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer setActiveTab={setActiveTab} />

      {/* Mandatory ICSI Disclaimer Modal */}
      {showDisclaimer && (
        <div className="disclaimer-overlay">
          <div className="disclaimer-modal">
            <div className="disclaimer-header">
              <Scale size={24} className="text-gold" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '0.5px' }}>
                ICSI Legal Disclaimer
              </h3>
            </div>
            
            <div className="disclaimer-body">
              <p>
                As per the guidelines issued by the <strong>Institute of Company Secretaries of India (ICSI)</strong>, practicing Company Secretaries are not permitted to advertise their services or solicit work directly or indirectly.
              </p>
              <p>
                By clicking <strong>&quot;I Agree &amp; Enter&quot;</strong> below, the user acknowledges and confirms that:
              </p>
              <ul style={{ paddingLeft: '20px', marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>The user is seeking information about Moganti & Associates (MSA) of their own accord and volition.</li>
                <li>There has been no advertisement, solicitation, personal communication, invitation, or inducement of any sort whatsoever from MSA or any of its members.</li>
                <li>The contents of this website are for informational purposes only and should not be construed as legal advice or professional solicitation.</li>
              </ul>
              <p style={{ fontSize: '0.82rem', borderTop: '1px dashed var(--border-color)', paddingTop: '10px' }}>
                Any information obtained or materials downloaded from this website is completely at the user&apos;s discretion and any transmission, receipt or use of this site does not create a professional-client relationship.
              </p>
            </div>
            
            <div className="disclaimer-footer">
              <button 
                className="btn btn-primary" 
                onClick={handleAcceptDisclaimer}
                style={{ width: '100%', padding: '12px' }}
              >
                I Agree &amp; Enter Site
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
