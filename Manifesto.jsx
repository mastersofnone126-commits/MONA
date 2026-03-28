import { Link } from 'react-router-dom';
import './Manifesto.css';

export default function Manifesto() {
  return (
    <section id="ethos" className="manifesto">
      <div className="container manifesto-layout">
        <div className="manifesto-left">
          <span className="t-micro manifesto-label">The Ethos</span>
          <h2 className="manifesto-headline t-display">
            Your bespoke<br />
            adventure<br />
            concierge.
          </h2>
        </div>

        <div className="manifesto-right">
          <p className="manifesto-lead">
            From the crest of a mountain to the hollow of a wave, we curate the planet's most elite outdoor journeys tailored exclusively for the modern explorer.
          </p>
          <div className="manifesto-details">
            <div className="manifesto-detail">
              <span className="t-mono manifesto-detail-label">Bespoke Planning</span>
              <p>We offer bespoke adventure trip planning, built entirely around you. Not a template. Not a package deal with a lanyard and a bus. A trip designed from the ground up based on where you want to go, what you want to feel, and how far outside your comfort zone you're willing to step.</p>
            </div>
            <div className="manifesto-detail">
              <span className="t-mono manifesto-detail-label">Obsessive Detail</span>
              <p>We handle the research, the logistics, the late-night phone calls, the backup plans for the backup plans, and the kind of obsessive attention to detail that turns a "that sounds cool" into a "that changed my life."</p>
            </div>
            <div className="manifesto-detail">
              <span className="t-mono manifesto-detail-label">24/7 On-Trip Support</span>
              <p>The best adventures come with a few curveballs, and we'd rather be the ones catching them. You focus on being present. We'll focus on everything else.</p>
            </div>
            <div className="manifesto-detail">
              <span className="t-mono manifesto-detail-label">The Confidence to Go</span>
              <p>Whether you've never left your time zone or you've got stamps on every page, we meet you where you are and build something worth remembering.</p>
            </div>
          </div>
          <Link to="/about" className="manifesto-cta t-mono">
            Read Our Story &nbsp;&rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
