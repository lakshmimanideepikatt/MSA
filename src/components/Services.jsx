import React from 'react';
import { 
  Building, 
  FileText, 
  ShieldCheck, 
  Globe, 
  Copyright, 
  Shuffle 
} from 'lucide-react';

const Services = () => {
  const serviceList = [
    {
      icon: <Building size={24} />,
      title: 'Business Incorporation',
      desc: 'End-to-end setup and registration services for different business structures in India.',
      bullets: [
        'Private Limited Companies',
        'Limited Liability Partnerships (LLP)',
        'One Person & Public Companies',
        'Section 8 Companies (NGOs)',
        'MOA & AOA Drafting'
      ]
    },
    {
      icon: <FileText size={24} />,
      title: 'Annual MCA Compliances',
      desc: 'Maintenance of statutory records and filing required forms with the Ministry of Corporate Affairs.',
      bullets: [
        'Filing Form AOC-4 (Financials)',
        'Filing Form MGT-7 (Annual Return)',
        'DIR-3 KYC & DPT-3 (Deposits)',
        'Statutory Register Maintenance',
        'Board & AGM Documentation'
      ]
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'Secretarial Audit',
      desc: 'Independent assessment of compliance under Section 204 of the Companies Act, 2013.',
      bullets: [
        'Secretarial Audit Reports (MR-3)',
        'Corporate Governance Certification',
        'SEBI Listing Agreement Audit',
        'Legal Due Diligence',
        'Systemic Defect Identification'
      ]
    },
    {
      icon: <Globe size={24} />,
      title: 'FEMA & FDI Advisory',
      desc: 'Expert guidance on Foreign Direct Investment, Outward Investment, and cross-border filings.',
      bullets: [
        'FC-GPR & FC-TRS Reporting',
        'Single Master Form (SMF) Filing',
        'ECB (External Borrowings) Filings',
        'Annual FLA Return Submission',
        'FDI Regulatory Approvals'
      ]
    },
    {
      icon: <Copyright size={24} />,
      title: 'Intellectual Property (IPR)',
      desc: 'Securing and defending your brand identity, inventions, and literary works.',
      bullets: [
        'Trademark Search & Registration',
        'Copyright Filing & Protection',
        'Patent Advisory Services',
        'IP Licensing & Franchising Agreements',
        'Trademark Renewal & Registry Hearing'
      ]
    },
    {
      icon: <Shuffle size={24} />,
      title: 'Corporate Restructuring',
      desc: 'Strategic design and compliance execution of structural changes in companies.',
      bullets: [
        'Mergers & Acquisitions Compliance',
        'Share Capital Alterations',
        'Drafting Shareholder Agreements',
        'Director Appointments & Resignations',
        'Winding Up & Strike Off (Form STK-2)'
      ]
    }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Core Advisory & Services</h2>
          <p className="section-subtitle">
            Providing comprehensive corporate solutions to ensure governance and business compliance.
          </p>
        </div>

        <div className="grid-3">
          {serviceList.map((svc, idx) => (
            <div key={idx} className="card service-card">
              <div className="service-icon-wrapper">
                {svc.icon}
              </div>
              <h3 className="service-title">{svc.title}</h3>
              <p className="service-desc">{svc.desc}</p>
              <ul className="service-bullets">
                {svc.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>
                    <span className="service-bullet-dot"></span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
