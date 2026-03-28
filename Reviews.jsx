import './Reviews.css';

const reviews = [
  {
    quote: "I've done guided trips before. This was the first time it felt like my trip, not a package someone sold me.",
    name: 'Jake M.',
    trip: 'Wind River Range, 2024',
  },
  {
    quote: "They took three vague sentences about what I wanted and turned it into the best week of my life.",
    name: 'Sarah K.',
    trip: 'Dolomites, 2024',
  },
  {
    quote: "No brochure. No upsell. Just a phone call, a handshake, and an adventure I'll never shut up about.",
    name: 'Chris R.',
    trip: 'Quetico, 2023',
  },
];

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="container">
        <div className="reviews-header">
          <span className="t-micro">From the Field</span>
        </div>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div className="review-card" key={i}>
              <blockquote className="review-quote t-display">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <div className="review-attribution">
                <span className="review-name t-mono">{r.name}</span>
                <span className="review-trip t-micro">{r.trip}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
