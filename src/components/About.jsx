import { CheckCircle2, Award} from 'lucide-react';

const About = () => {
  const values = [
    {
      title: 'Meticulous Compliance',
      description: 'We believe that zero-defect filings and absolute precision form the foundation of corporate credibility.'
    },
    {
      title: 'Boardroom Leadership',
      description: 'We act as trusted advisers to corporate boards, providing timely opinions and governance reviews.'
    },
    {
      title: 'Proactive Deadlines',
      description: 'We actively monitor the MCA, SEBI, and FDI updates so you never miss compliance windows.'
    }
  ];

  return (
    <section id="about" className="section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Our Practice</h2>
          <p className="section-subtitle">
            Delivering excellence in secretarial compliance, legal assurance, and corporate advisory.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h3 style={{ fontSize: '1.8rem', marginBottom: '16px', color: '#fff' }}>
              Moganti Sundeep & Associates (MSA)
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              At MSA, we bridge the gap between complex legal statutes and day-to-day business operations. Founded by professionals with multi-disciplinary backgrounds in Corporate Law, Accounting, and Boardroom Administration, we cater to startups, SMEs, and large conglomerates alike.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
              Our practice is built on a simple foundation: Corporate Governance is not just a statutory burden; it is a mechanism to attract investment, build partner trust, and secure long-term enterprise growth.
            </p>

            <div className="about-features">
              {values.map((val, idx) => (
                <div key={idx} className="about-feature-item">
                  <CheckCircle2 className="about-feature-icon" size={24} />
                  <div>
                    <h4 className="about-feature-title">{val.title}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{val.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-card-container">
            <div className="about-decorative-glow"></div>
            <div className="about-card">
              <div className="badge-seal">
                <Award size={40} className="text-gold" />
              </div>
              <h3 className="founder-title">CS Sundeep Moganti</h3>
              <p className="founder-subtitle">B.com, LL.M </p>
              <div style={{ width: '40px', height: '2px', backgroundColor: 'var(--accent-gold)', margin: '15px auto' }}></div>
              <p className="founder-desc" style={{ marginBottom: '15px' }}>
                Principal Company Secretary & Founder
              </p>
              <p className="founder-desc" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                With extensive qualifications in Corporate Secretaryship, General Laws, and Accounting, he leads the practice, serving as an advisor to numerous corporate boards on complex MCA compliance and corporate restructuring affairs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
