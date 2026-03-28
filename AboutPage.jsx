import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import './AboutPage.css';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <Nav />

      {/* Hero */}
      <div className="about-hero">
        <img src="/hero.jpeg" alt="MONA crew in the Wind River Range" />
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <Link to="/" className="about-back t-mono">&larr; Home</Link>
          <h1 className="about-title t-display">Our Story</h1>
        </div>
      </div>

      {/* Story */}
      <div className="about-body container">
        <div className="about-story">
          <p className="about-lede t-display">
            I grew up reading about great adventurers and their near-death experiences. For a long time I believed my calling was to become an explorer.
          </p>

          <div className="about-text">
            <p>As I got older, I realized there wasn't much left on the map that hadn't already been explored.</p>
            <p>That didn't matter. I still wanted a life of adventure.</p>
            <p>I wanted to wade through jungle rivers with snakes slipping silently through the water and my heart beating a million times a minute. I wanted to hang on the side of mountains with no one around except my climbing partner, our whoops of delight and fear echoing across the rock. I wanted to drink local moonshine in dive bars and connect with people whose lives looked nothing like my own.</p>
            <p>I wanted to feel that rush of fear and adrenaline and know I had just gotten away with something the rest of the world would never know about.</p>
          </div>
        </div>

        <div className="about-image-break">
          <img src="/gallery/wind-river/2.jpg" alt="Mountain landscape" />
        </div>

        <div className="about-story">
          <div className="about-text">
            <p>I wanted to be the guy who shows up to an evening with friends and tells stories about far-away places and improbable mishaps. I wanted things to go wrong sometimes, because in adventure that often means everything is going right. I wanted to get lost. I wanted to step into situations that were uncomfortable or uncertain, because that is when you feel most alive.</p>
            <p>I wanted to fish, hunt, climb, surf, and dive in the remote corners of the world. I wanted to come home with cuts and scrapes, a few beautiful photographs, and a hell of a story to go with them.</p>
            <p>In my imagination I would be the Dos Equis "Most Interesting Man in the World". Just as comfortable at a royal ball in Vienna as bushwhacking through tropical jungle, swatting mosquitoes and wondering what might be moving in the trees around me.</p>
            <p>I wanted to live a life like the people I admired. Yukon Cornelius from Rudolph. Steve Irwin. Yvon Chouinard. Ernest Hemingway. Anthony Bourdain.</p>
          </div>
        </div>

        <div className="about-quote">
          <blockquote className="t-display">
            "A life of curiosity and adventure."
          </blockquote>
        </div>

        <div className="about-story">
          <div className="about-text">
            <p>Because life does not come without risks. You either learn to take them, or you stay home and watch life on TV.</p>
            <p>That belief became Master of None Adventures. A way to help others experience the kind of travel that changes the way you see the world.</p>
          </div>
        </div>

        {/* Values / Approach */}
        <div className="about-values">
          <h2 className="about-values-title t-display">How We Work</h2>
          <div className="about-values-grid">
            <div className="about-value">
              <span className="about-value-num t-mono">01</span>
              <h3 className="about-value-title t-display">No Templates</h3>
              <p className="about-value-desc">Every trip is built from scratch. We don't recycle itineraries. Your trip has never been run before and it never will be again.</p>
            </div>
            <div className="about-value">
              <span className="about-value-num t-mono">02</span>
              <h3 className="about-value-title t-display">Small Groups</h3>
              <p className="about-value-desc">We cap every trip at four to eight people. Small enough to move fast, connect deeply, and actually hear the wilderness.</p>
            </div>
            <div className="about-value">
              <span className="about-value-num t-mono">03</span>
              <h3 className="about-value-title t-display">Real Adventure</h3>
              <p className="about-value-desc">We don't sanitize the experience. Mud, altitude, cold hands, and the occasional wrong turn — that's where the stories come from.</p>
            </div>
            <div className="about-value">
              <span className="about-value-num t-mono">04</span>
              <h3 className="about-value-title t-display">Invisible Logistics</h3>
              <p className="about-value-desc">We handle every detail so you don't have to think about it. You focus on the experience. We focus on everything else.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
