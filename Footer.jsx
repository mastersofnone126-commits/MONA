import { useState } from 'react';
import './Footer.css';

const tripTypes = [
  'Alpine / Mountain',
  'Fly Fishing',
  'Backpacking',
  'Climbing',
  'Coastal / Surf',
  'Open to suggestions - surprise me',
];

export default function Footer() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    tripTypes: [],
    message: '',
  });

  const handleCheck = (type) => {
    setForm(prev => ({
      ...prev,
      tripTypes: prev.tripTypes.includes(type)
        ? prev.tripTypes.filter(t => t !== type)
        : [...prev.tripTypes, type],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <h2 className="footer-headline t-display">Get In Touch</h2>

        <form className="footer-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <label className="form-label">Name</label>
            <div className="form-row-split">
              <div className="form-group">
                <span className="form-sublabel">First Name <span className="req">(required)</span></span>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={e => setForm({ ...form, firstName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <span className="form-sublabel">Last Name <span className="req">(required)</span></span>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={e => setForm({ ...form, lastName: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <label className="form-label">Email <span className="req">(required)</span></label>
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="form-section">
            <label className="form-label">Phone <span className="req">(required)</span></label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="form-section">
            <label className="form-label">Trip Type</label>
            <div className="checkbox-grid">
              {tripTypes.map(type => (
                <label className="checkbox-item" key={type}>
                  <input
                    type="checkbox"
                    checked={form.tripTypes.includes(type)}
                    onChange={() => handleCheck(type)}
                  />
                  <span className="checkbox-box"></span>
                  <span className="checkbox-label">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-section">
            <label className="form-label">Tell Us More</label>
            <p className="form-helper">
              What you're chasing, what's on your list, what kind of trip you're looking for — whatever helps us understand what a great trip looks like for you.
            </p>
            <textarea
              rows="4"
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <button type="submit" className="submit-btn">Send It</button>
        </form>

        <div className="footer-bottom">
          <div>© 2024 MASTER OF NONE ADVENTURES</div>
          <div className="footer-links">
            <a href="#">INSTAGRAM ↗</a>
            <a href="#">ARCHIVE ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
