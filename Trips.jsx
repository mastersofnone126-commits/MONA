import { Link } from 'react-router-dom';
import { journals } from '../data/journals';
import './Trips.css';

// Show first 3 journals on homepage
const HOMEPAGE_LIMIT = 3;

export default function Trips() {
  const featured = journals.slice(0, HOMEPAGE_LIMIT);

  return (
    <section id="trips" className="trips-section">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title t-display">
            Expedition<br />Journals
          </h2>
          <Link to="/journals" className="section-view-all t-mono">
            View All Journals &rarr;
          </Link>
        </header>

        {featured.map((trip, i) => (
          <article
            className={`trip-row ${i > 0 ? 'trip-row--spaced' : ''}`}
            key={trip.id}
          >
            <div className="trip-info">
              <div className="trip-meta-top t-micro">
                <span className="trip-tier">{trip.tier}</span>
                <span>{trip.ref}</span>
              </div>

              <h3 className="trip-name t-display">
                {trip.name.split('\n').map((line, j) => (
                  <span key={j}>{line}{j < trip.name.split('\n').length - 1 && <br />}</span>
                ))}
              </h3>

              <div className="trip-data-grid">
                <div className="data-item">
                  <span className="t-micro">Region</span>
                  <span className="data-val">{trip.region}</span>
                </div>
                <div className="data-item">
                  <span className="t-micro">Duration</span>
                  <span className="data-val">{trip.duration}</span>
                </div>
                <div className="data-item">
                  <span className="t-micro">Group</span>
                  <span className="data-val">{trip.group}</span>
                </div>
                {trip.price && (
                  <div className="data-item">
                    <span className="t-micro">Starting From</span>
                    <span className="data-val">
                      {trip.price}<sup style={{ fontSize: '0.5em' }}>*</sup>
                    </span>
                  </div>
                )}
              </div>

              <Link to={`/journal/${trip.id}`} className="read-more-btn t-mono">
                Read Journal ↗
              </Link>
            </div>

            <div className="trip-visual">
              <Link to={`/journal/${trip.id}`} className="trip-img-link">
                <div className="trip-img-wrap">
                  <img src={trip.image} alt={trip.imageAlt} />
                </div>
              </Link>

              {Array.isArray(trip.description) ? (
                <div className="trip-desc-journal">
                  {trip.description.map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </div>
              ) : (
                <p className="trip-desc">{trip.description}</p>
              )}

              {trip.itinerary.length > 0 && (
                <div className="itinerary">
                  {trip.itinerary.map(item => (
                    <div className="itinerary-row" key={item.day}>
                      <span className="itin-day">{item.day}</span>
                      <span className="itin-desc">{item.desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
