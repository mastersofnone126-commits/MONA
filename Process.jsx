import './Process.css';

const steps = [
  {
    num: 'STEP 01 //',
    title: "Let's Talk",
    desc: "We kick things off with a call. No forms, no questionnaires \u2014 just a real conversation. We want to know what excites you, what scares you (in a good way), what your idea of a perfect adventure actually looks like. First-timer or seasoned traveler, bucket list dream or spontaneous escape \u2014 we're listening.",
  },
  {
    num: 'STEP 02 //',
    title: 'We Get to Work',
    desc: 'Based on everything you\u2019ve told us, we put together a custom trip draft. Tailored to you, your timeline, and your appetite for the unknown. We handle the research, the routing, the logistics \u2014 all of it.',
  },
  {
    num: 'STEP 03 //',
    title: 'We Refine It Together',
    desc: "You review the draft and tell us what you love, what you'd tweak, and what feels off. We go back in, sharpen the plan, and get it exactly right. This is your adventure \u2014 it should feel that way.",
  },
  {
    num: 'STEP 04 //',
    title: "You Go. We've Got You.",
    desc: "You head out into the world. We stay back and keep the engine running. 24/7 support throughout your entire trip. If something unexpected happens \u2014 and sometimes it does \u2014 we're already on it.",
  },
  {
    num: 'STEP 05 //',
    title: 'You Come Home Changed',
    desc: 'You walk through your front door exhausted, fulfilled, and ready to sleep in your own bed. You close your eyes and relive the last week in your dreams. Then, sometime the next morning \u2014 coffee in hand, bliss still lingering \u2014 you open your phone and ask us one thing: "What\'s next?"',
  },
];

export default function Process() {
  return (
    <section id="process" className="process">
      <div className="container">
        <div className="process-intro">
          <h2 className="process-title t-display">Adventure Shouldn't Be Something You Just Watch</h2>
          <p className="process-lead t-body">We got tired of seeing other people's wild adventures play out on a five-inch screen. Tired of living vicariously through someone else's highlight reel. So we decided to do something about it — and we want to take you with us.</p>
          <p className="process-lead t-body">Here's the thing: not having experience is not a reason to miss out. It never was. You don't need to know how to haggle in three languages, navigate a foreign ferry system, or convince a guesthouse owner in the middle of nowhere to hold your reservation. That's our job.</p>
          <p className="process-lead t-body">Because here's what nobody tells you: truly great adventures aren't spontaneous. They're built. Behind every jaw-dropping trip is a mountain of research, a spreadsheet that would make your head spin, and an embarrassing number of phone calls with mysterious individuals and indistinguishable accents. That's not the glamorous part — but it's what makes the glamorous part possible. And honestly? We love it.</p>
        </div>
        <div className="process-grid">
          {steps.map(step => (
            <div className="process-step" key={step.num}>
              <span className="step-num">{step.num}</span>
              <h4 className="step-title">{step.title}</h4>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
