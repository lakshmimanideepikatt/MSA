import React, { useState } from 'react';
import { AlertCircle, Calendar as CalendarIcon, Info } from 'lucide-react';

const ComplianceCalendar = () => {
  const [activeCategory, setActiveCategory] = useState('pvt');

  const categories = [
    { id: 'pvt', label: 'Private Limited Company' },
    { id: 'llp', label: 'LLP (Limited Liability Partnership)' },
    { id: 'tax', label: 'Corporate Tax & GST' }
  ];

  const complianceData = {
    pvt: [
      {
        day: '30',
        month: 'Apr',
        title: 'Form MSME-1 (Half-Yearly)',
        tag: 'MCA',
        desc: 'Filing of half-yearly return with Registrar of Companies (ROC) regarding outstanding payments to MSME suppliers exceeding 45 days.',
        penalty: 'Penalty: Up to ₹25,000 and ₹1,000 per day of delay for the company and officers.'
      },
      {
        day: '30',
        month: 'Jun',
        title: 'Form DPT-3 (Return of Deposits)',
        tag: 'MCA',
        desc: 'Annual return of outstanding loans, advances, or deposits received by the company as of 31st March.',
        penalty: 'Penalty: ₹5,000 flat, and additional daily fines if default continues.'
      },
      {
        day: '30',
        month: 'Sep',
        title: 'DIR-3 KYC (Director KYC)',
        tag: 'MCA',
        desc: 'Mandatory annual verification of Director Identification Number (DIN) details for all active directors.',
        penalty: 'Penalty: Deactivation of DIN and a flat late fee of ₹5,000 upon late activation.'
      },
      {
        day: '30',
        month: 'Oct',
        title: 'Form AOC-4 (Financial Filing)',
        tag: 'MCA / ROC',
        desc: 'Submission of audited Balance Sheet, Profit & Loss Account, Director\'s Report, and Auditor\'s Report (due within 30 days of AGM).',
        penalty: 'Penalty: ₹100 per day of delay for late filing, with a cap on cumulative fines.'
      },
      {
        day: '29',
        month: 'Nov',
        title: 'Form MGT-7 (Annual Return)',
        tag: 'MCA / ROC',
        desc: 'Filing of comprehensive Annual Return detailing shareholding structure, transfers, and directors\' changes (due within 60 days of AGM).',
        penalty: 'Penalty: ₹100 per day of delay for both the company and designated officers.'
      }
    ],
    llp: [
      {
        day: '30',
        month: 'May',
        title: 'LLP Form 11 (Annual Return)',
        tag: 'LLP MCA',
        desc: 'Annual return of partners, contributions, and summary of changes in partners during the financial year.',
        penalty: 'Penalty: ₹100 per day of delay (no maximum cap for late filing).'
      },
      {
        day: '30',
        month: 'Sep',
        title: 'DIR-3 KYC (Designated Partner)',
        tag: 'MCA',
        desc: 'Annual verification of Designated Partner Identification Number (DPIN) for LLPs.',
        penalty: 'Penalty: Deactivation of DPIN and flat penalty of ₹5,000 for activation.'
      },
      {
        day: '30',
        month: 'Oct',
        title: 'LLP Form 8 (Solvency Filing)',
        tag: 'LLP MCA',
        desc: 'Statement of Account and Solvency, declaring assets, liabilities, and solvency certificate signed by Designated Partners.',
        penalty: 'Penalty: ₹100 per day of delay (no maximum cap for late filing).'
      }
    ],
    tax: [
      {
        day: '07',
        month: 'Monthly',
        title: 'TDS / TCS Deposit',
        tag: 'Direct Tax',
        desc: 'Monthly payment of Tax Deducted at Source (TDS) and Tax Collected at Source (TCS) deducted in the previous month.',
        penalty: 'Penalty: Interest of 1.5% per month for late payment and 1% for late deduction.'
      },
      {
        day: '11',
        month: 'Monthly',
        title: 'Form GSTR-1 (GST Sales)',
        tag: 'Indirect Tax',
        desc: 'Filing details of outward supplies of goods and services by taxpayers with turnover above threshold or opting monthly.',
        penalty: 'Penalty: ₹50 per day (₹20 for nil returns) late fee.'
      },
      {
        day: '20',
        month: 'Monthly',
        title: 'Form GSTR-3B (GST Payment)',
        tag: 'Indirect Tax',
        desc: 'Monthly self-declaration of summary GST liability, input tax credit (ITC) claimed, and net tax paid.',
        penalty: 'Penalty: Late fee of ₹50 per day + 18% per annum interest on unpaid tax amount.'
      },
      {
        day: '31',
        month: 'Oct',
        title: 'Corporate Income Tax Return',
        tag: 'Direct Tax',
        desc: 'Annual Income Tax Return (ITR-6) filing for companies requiring audit under the Income Tax Act.',
        penalty: 'Penalty: Late fee up to ₹5,000 under section 234F, plus interest on tax due.'
      }
    ]
  };

  return (
    <section id="calendar" className="section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Compliance Calendar</h2>
          <p className="section-subtitle">
            Keep track of critical statutory dates and avoid hefty penalties. Filter by business entity below.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="calendar-controls">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`calendar-tab ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Info Banner */}
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            backgroundColor: 'rgba(38, 56, 104, 0.4)', 
            border: '1px solid var(--border-color)', 
            padding: '16px 20px', 
            borderRadius: '8px', 
            maxWidth: '900px', 
            margin: '0 auto 40px',
            fontSize: '0.9rem',
            color: 'var(--text-muted)'
          }}
        >
          <Info size={20} className="text-gold" style={{ flexShrink: 0 }} />
          <span>
            <strong>Disclaimer:</strong> Filing deadlines are subject to extensions announced by MCA and Ministry of Finance. For specific transactions, custom due dates apply. Please consult our office for precise timelines.
          </span>
        </div>

        {/* Timeline */}
        <div className="timeline">
          {complianceData[activeCategory].map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-date">
                <div className="timeline-day">{item.day}</div>
                <div className="timeline-month">{item.month}</div>
              </div>
              
              <div className="timeline-badge"></div>
              
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">{item.title}</h3>
                  <span className="timeline-tag">{item.tag}</span>
                </div>
                <p className="timeline-desc">{item.desc}</p>
                <div className="timeline-penalty">
                  <AlertCircle size={14} style={{ flexShrink: 0 }} />
                  <span>{item.penalty}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComplianceCalendar;
