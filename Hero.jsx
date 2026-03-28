import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-bg">
        <img
          src="/hero.jpeg"
          alt="Three hikers in the Wind River Range"
        />
      </div>

      <div className="hero-top-meta t-micro">
        <div className="hero-meta-col">
          <span>EST. 2024</span>
          <span>VOL. 01</span>
        </div>
      </div>

      <h1 className="hero-title t-display">
        <span className="hero-title-main">Master of None</span>
        <span className="hero-title-sub t-mono">Adventures</span>
      </h1>

      <div className="hero-bottom">
        <div className="hero-desc">
          We build adventures from scratch for people who want to see the world on their own terms.
        </div>
        <div className="hero-data">
          <span>Coordinates // Global</span>
          <span>Mode // Bespoke</span>
          <span>Status // Active</span>
        </div>
      </div>
    </header>
  );
}
