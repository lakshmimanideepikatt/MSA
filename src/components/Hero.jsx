import React from 'react';
import { ArrowRight, Calendar, ShieldCheck } from 'lucide-react';

const Hero = ({ setActiveTab }) => {
  
  const handleAction = (tabId) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: '5+', label: 'Years of Expertise' },
    { value: '500+', label: 'Businesses Incorporated' },
    { value: '100%', label: 'Compliance Record' },
    { value: '150+', label: 'Retainer Clients' }
  ];

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-subtitle-tag">
            <ShieldCheck size={16} className="text-gold" />
            <span>Corporate Law & Compliance Advisor</span>
          </div>
          
          <h1 className="hero-title">
            Strategic Compliance & Governance Solutions for <span>Modern Enterprises</span>
          </h1>
          
          <p className="hero-description">
            MSA (Moganti Sundeep & Associates) is a trusted corporate compliance firm offering expert Secretarial Audits, Board Advisory, Company Incorporations, and FEMA consultation. We safeguard your business and streamline regulatory obligations.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => handleAction('contact')}>
              Schedule Consultation
              <ArrowRight size={16} className="btn-icon" />
            </button>
            <button className="btn btn-secondary" onClick={() => handleAction('calendar')}>
              <Calendar size={16} style={{ marginRight: '8px' }} />
              View Compliance Deadlines
            </button>
          </div>
          
          <div className="hero-stats">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <span className="stat-num">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
