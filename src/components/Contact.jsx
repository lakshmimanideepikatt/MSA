import  { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    entity: 'pvt',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        entity: 'pvt',
        message: ''
      });
    }, 1500);
  };

  const contactDetails = [
    {
      icon: <Mail size={20} />,
      label: 'Email Address',
      value: 'sundeep@csmoganti.co.in'
    },
    {
      icon: <Phone size={20} />,
      label: 'Phone Number',
      value: '+91 000000000'
    },
    {
      icon: <MapPin size={20} />,
      label: 'Office Location',
      value: 'Hyderabad, Telangana, India'
    }
  ];

  const officeHours = [
    { day: 'Monday - Friday', time: '9:30 AM - 6:30 PM' },
    { day: 'Saturday', time: '10:00 AM - 2:00 PM' },
    { day: 'Sunday', time: 'Closed' }
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Initiate your consultation. Fill out the form below or contact our office directly.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info Details Panel */}
          <div className="contact-info-panel">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '10px' }}>
              Office Contact
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>
              Have questions about corporate compliance, restructuring, or brand registration? Our professional support team is ready to assist you.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', margin: '15px 0' }}>
              {contactDetails.map((detail, idx) => (
                <div key={idx} className="contact-detail-item">
                  <div className="contact-icon-box">
                    {detail.icon}
                  </div>
                  <div>
                    <div className="contact-label">{detail.label}</div>
                    <div className="contact-value">{detail.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Operating Hours Panel */}
            <div style={{ backgroundColor: 'var(--panel-color)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Clock size={20} className="text-gold" />
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Office Hours</h4>
              </div>
              <div className="hours-grid">
                {officeHours.map((hours, idx) => (
                  <div key={idx} className="hours-row">
                    <span className="hours-day">{hours.day}</span>
                    <span className="hours-time">{hours.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '24px' }}>
                Consultation Inquiry
              </h3>

              {isSubmitted && (
                <div className="form-success-msg">
                  <CheckCircle size={20} style={{ flexShrink: 0 }} />
                  <span>Your consultation request has been submitted successfully! We will get in touch with you shortly.</span>
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="e.g. Rajesh Kumar"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="e.g. rajesh@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-control"
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="entity">Business Entity Type</label>
                <select
                  id="entity"
                  name="entity"
                  className="form-control"
                  value={formData.entity}
                  onChange={handleChange}
                  style={{ appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23C89F47\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center', backgroundSize: '16px' }}
                >
                  <option value="pvt">Private Limited Company</option>
                  <option value="llp">LLP (Partnership)</option>
                  <option value="opc">One Person Company</option>
                  <option value="prop">Sole Proprietorship</option>
                  <option value="other">Other / Not Incorporated</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '30px' }}>
                <label className="form-label" htmlFor="message">Message / Query Details</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  placeholder="Describe your legal or compliance requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary form-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <Send size={16} className="btn-icon" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
