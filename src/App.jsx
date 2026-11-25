
import "./index.css";

import xtremeEcho from "./assets/events/xtremeEcho.jpeg";
import wpvlImage from "./assets/events/wpvlImage.jpeg";
import UPT20 from "./assets/events/UPT20.jpeg";
import ultraTechramada from "./assets/events/ultraTechramada.jpeg";
import shreeCement from "./assets/events/shree cement.jpeg";
import VivoKishanTak from "./assets/events/VivoKishanTak.jpeg";

const events = [
  {
    title: "Xtreme Echo",
    category: "LIVE EVENT",
    description:
      "An energetic live event experience brought to life by Inspirebliss Events.",
    image: xtremeEcho,
  },
  {
    title: "WPVL Event",
    category: "SPORTS EVENT",
    description:
      "A memorable sports event experience by Inspirebliss Events.",
    image: wpvlImage,
  },
  {
    title: "UP T20",
    category: "SPORTS EVENT",
    description:
      "Bringing energy and excitement to the world of sports.",
    image: UPT20,
  },
  {
    title: "UltraTech Ramada",
    category: "CORPORATE EVENT",
    description:
      "A professionally managed event experience by Inspirebliss Events.",
    image: ultraTechramada,
  },
  {
    title: "Shree Cement",
    category: "BRAND EVENT",
    description:
      "Creating engaging brand experiences and interactions.",
    image: shreeCement,
  },
  {
    title: "Vivo Kishan Tak",
    category: "BRAND EVENT",
    description:
      "A special brand experience presented by Inspirebliss Events.",
    image: VivoKishanTak,
  },
];

function App() {
  return (
    <>
      {/* NAVBAR */}
      
<nav className="navbar">
  <a href="#home" className="logo">
    INSPIRE<span>BLISS.</span>
  </a>

  <input type="checkbox" id="menu-toggle" />

  <label htmlFor="menu-toggle" className="menu-icon">
    <span></span>
    <span></span>
    <span></span>
  </label>

  <div className="nav-links">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#events">Events</a>
    <a href="#contact">Contact</a>
    <a href="#contact" className="mobile-contact">Let's Talk ↗</a>
  </div>

  <a href="#contact" className="nav-btn">
    Let's Talk ↗
  </a>
</nav>

      {/* HOME */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="tagline">INSPIREBLISS EVENTS</p>

          <h1>
            WE CREATE
            <br />
            <span>UNFORGETTABLE</span>
            <br />
            EXPERIENCES.
          </h1>

          <p className="hero-text">
            We turn ideas into extraordinary experiences through
            creative planning, flawless execution and unforgettable events.
          </p>

          <a href="#events" className="main-btn">
            Explore Our Events ↗
          </a>
        </div>

        <div className="hero-bottom">
          <span>CREATIVE IDEAS. PERFECT EXECUTION.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about section">
        <p className="section-label">WHO WE ARE</p>

        <h2>
          WE MAKE EVERY
          <br />
          <span>MOMENT SPECIAL.</span>
        </h2>

        <p className="about-text">
          Inspirebliss Events is an event management company focused on
          creating memorable experiences. From corporate events and brand
          promotions to product launches and live shows, we bring creativity
          and precision to every event.
        </p>
      </section>

      {/* EVENTS */}
      <section id="events" className="events section">
        <div className="section-heading">
          <div>
            <p className="section-label">OUR WORK</p>
            <h2>
              EVENTS WE <span>CREATE.</span>
            </h2>
          </div>

          <p className="events-description">
            Every event has a story.
            <br />
            We make it unforgettable.
          </p>
        </div>

        <div className="events-grid">
          {events.map((event, index) => (
            <div className="event-card" key={index}>
              <img src={event.image} alt={event.title} />

              <div className="event-info">
                <p>{event.category}</p>
                <h3>{event.title}</h3>
                <p className="event-description">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="footer">
        <p className="section-label">LET'S CONNECT</p>

        <h2>
          HAVE AN EVENT
          <br />
          <span>IN MIND?</span>
        </h2>

        <p className="footer-text">
          Let's create something unforgettable together.
        </p>

        <div className="contact-links">
          <a href="https://wa.me/91XXXXXXXXXX">
            WhatsApp ↗
          </a>

          <a href="mailto:YOUR_EMAIL@gmail.com">
            Email Us ↗
          </a>

          <a
            href="https://www.instagram.com/inspirebliss.events/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>

           <a
            href="https://www.facebook.com/people/Inspire-Bliss-Events/100083349961669/"
            target="_blank"
            rel="noreferrer"
          >
            facebook ↗
          </a>
        </div>

        <div className="footer-bottom">
          <a href="#home" className="logo">
            INSPIRE<span>BLISS.</span>
          </a>

          <p>© 2026 Inspirebliss Events. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
