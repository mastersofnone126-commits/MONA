import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { journals } from '../data/journals';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import './JournalsListPage.css';

const filters = ['All', 'Expeditions', 'Journeys', 'Escapes'];

export default function JournalsListPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = journals.filter(t =>
    activeFilter === 'All' ? true : t.category === activeFilter
  );

  return (
    <div className="journals-list-page">
      <Nav />

      <div className="journals-list-header">
        <div className="container">
          <Link to="/" className="jl-back t-mono">&larr; Home</Link>
          <h1 className="jl-title t-display">Expedition<br />Journals</h1>
          <p className="jl-subtitle t-body">
            Every trip we run becomes a journal. Not a brochure — a real account of what happened, what we saw, and what it felt like. These are ours.
          </p>
          <div className="jl-filter-nav">
            {filters.map(f => (
              <button
                key={f}
                className={`filter-btn${activeFilter === f ? ' active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="journals-list-grid container">
        {filtered.map(journal => (
          <Link to={`/journal/${journal.id}`} className="jl-card" key={journal.id}>
            <div className="jl-card-img">
              <img src={journal.image} alt={journal.imageAlt} loading="lazy" />
              <div className="jl-card-overlay">
                <span className="t-micro jl-card-tier">{journal.tier}</span>
              </div>
            </div>
            <div className="jl-card-info">
              <span className="t-micro jl-card-ref">{journal.ref}</span>
              <h3 className="jl-card-name t-display">{journal.nameShort}</h3>
              <div className="jl-card-meta t-mono">
                <span>{journal.region}</span>
                <span>{journal.duration}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Footer />
    </div>
  );
}
