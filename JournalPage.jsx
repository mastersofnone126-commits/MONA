import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { journals } from '../data/journals';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import './JournalPage.css';

export default function JournalPage() {
  const { id } = useParams();
  const journal = journals.find(j => j.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!journal) {
    return (
      <div className="journal-not-found">
        <Link to="/" className="journal-back t-mono">← Back</Link>
        <p>Journal not found.</p>
      </div>
    );
  }

  return (
    <div className="journal-page">
      <Nav />

      {/* Hero */}
      <div className="journal-hero">
        <img src={journal.heroImage} alt={journal.imageAlt} />
        <div className="journal-hero-overlay" />
        <div className="journal-hero-content">
          <Link to="/#trips" className="journal-back t-mono">← All Journals</Link>
          <div className="journal-hero-meta t-micro">
            <span className="journal-tier">{journal.tier}</span>
            <span>{journal.ref}</span>
          </div>
          <h1 className="journal-title t-display">
            {journal.name.split('\n').map((line, i) => (
              <span key={i}>{line}{i < journal.name.split('\n').length - 1 && <br />}</span>
            ))}
          </h1>
        </div>
      </div>

      {/* Stats bar */}
      <div className="journal-stats">
        <div className="container">
          <div className="journal-stats-grid">
            <div className="stat-item">
              <span className="t-micro">Region</span>
              <span className="stat-val">{journal.region}</span>
            </div>
            <div className="stat-item">
              <span className="t-micro">Duration</span>
              <span className="stat-val">{journal.duration}</span>
            </div>
            <div className="stat-item">
              <span className="t-micro">Group Size</span>
              <span className="stat-val">{journal.group}</span>
            </div>
            {journal.price && (
              <div className="stat-item">
                <span className="t-micro">Starting From</span>
                <span className="stat-val">{journal.price}<sup>*</sup></span>
              </div>
            )}
            <div className="stat-item stat-cta">
              <a href="/#contact" className="journal-inquire-btn t-mono">Inquire ↗</a>
            </div>
          </div>
        </div>
      </div>

      {/* Body content */}
      <div className="journal-body container">
        {journal.fullContent.map((block, i) => {
          if (block.type === 'text') {
            return (
              <div className="journal-text-block" key={i}>
                {block.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            );
          }
          if (block.type === 'image-full') {
            return (
              <div className="journal-img-full" key={i}>
                <img src={block.src} alt={block.alt} />
              </div>
            );
          }
          if (block.type === 'image-pair') {
            return (
              <div className="journal-img-pair" key={i}>
                {block.images.map((img, j) => (
                  <div className="journal-img-pair-item" key={j}>
                    <img src={img.src} alt={img.alt} />
                  </div>
                ))}
              </div>
            );
          }
          return null;
        })}

        {/* Itinerary */}
        {journal.itinerary.length > 0 && (
          <div className="journal-itinerary">
            <h2 className="journal-itin-title t-display">The Route</h2>
            {journal.itinerary.map(item => (
              <div className="journal-itin-row" key={item.day}>
                <span className="itin-day t-mono">{item.day}</span>
                <span className="itin-desc">{item.desc}</span>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="journal-cta">
          <p className="t-display journal-cta-text">
            Interested in a trip like this?
          </p>
          <a href="#contact" className="journal-cta-btn t-mono" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Start a Conversation ↗</a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
