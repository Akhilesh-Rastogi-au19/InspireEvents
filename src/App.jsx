
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import "./index.css";

import xtremeEcho from "./assets/events/xtremeEcho.jpeg";
import wpvlImage from "./assets/events/wpvlImage.jpeg";
import UPT20 from "./assets/events/UPT20.jpeg";
import ultraTechramada from "./assets/events/ultraTechramada.jpeg";
import shreeCement from "./assets/events/shree cement.jpeg";
import VivoKishanTak from "./assets/events/VivoKishanTak.jpeg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
  const containerRef = useRef(null);
  const menuToggleRef = useRef(null);

  const closeMobileMenu = () => {
    if (menuToggleRef.current) {
      menuToggleRef.current.checked = false;
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scroll progress indicator
        gsap.to(".scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        });

        // Navbar & Hero entrance timeline
        const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

        heroTl
          .from(".navbar .logo, .nav-btn, .menu-icon", {
            y: -16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: "transform,opacity",
          })
          .from(
            ".hero-bg",
            {
              scale: 1.1,
              opacity: 0.5,
              duration: 1.25,
              ease: "power2.out",
              clearProps: "opacity",
            },
            0
          )
          .from(
            ".hero .tagline",
            {
              y: 22,
              opacity: 0,
              duration: 0.6,
            },
            0.18
          )
          .from(
            ".hero h1 .line-inner",
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.85,
              stagger: 0.13,
            },
            0.3
          )
          .from(
            ".hero .hero-text",
            {
              y: 24,
              opacity: 0,
              duration: 0.7,
            },
            0.58
          )
          .from(
            ".hero .main-btn",
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
              clearProps: "transform",
            },
            0.72
          )
          .from(
            ".hero-bottom",
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
            },
            0.82
          );

        // Continuous subtle bounce on the scroll hint
        gsap.to(".scroll-cue", {
          y: 5,
          duration: 1.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Hero ScrollTrigger parallax & fade on scroll
        gsap.to(".hero-bg", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-parallax", {
          y: -65,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // About section ScrollTrigger
        const aboutTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".about",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        aboutTl
          .from(".about .section-label", {
            y: 22,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
          })
          .from(
            ".about h2 .line-inner",
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.8,
              stagger: 0.13,
              ease: "power3.out",
            },
            "-=0.3"
          )
          .from(
            ".about-text",
            {
              y: 28,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
            },
            "-=0.45"
          );

        // Events heading ScrollTrigger
        const eventsHeadTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".events",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        eventsHeadTl
          .from(".events .section-label", {
            y: 22,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
          })
          .from(
            ".events h2",
            {
              y: 34,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
            },
            "-=0.3"
          )
          .from(
            ".events-description",
            {
              y: 24,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.45"
          );

        // Events cards batch ScrollTrigger (adapts across 3-col, 2-col, 1-col grids)
        gsap.set(".event-card", { y: 55, opacity: 0, scale: 0.96 });

        ScrollTrigger.batch(".event-card", {
          start: "top 88%",
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: "power3.out",
              overwrite: true,
              clearProps: "transform",
            }),
          onLeaveBack: (batch) =>
            gsap.to(batch, {
              y: 55,
              opacity: 0,
              scale: 0.96,
              duration: 0.4,
              ease: "power2.in",
              overwrite: true,
            }),
        });

        // Footer / Contact ScrollTrigger
        const footerTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".footer",
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        });

        footerTl
          .from(".footer .section-label", {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
          })
          .from(
            ".footer h2 .line-inner",
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.8,
              stagger: 0.13,
              ease: "power3.out",
            },
            "-=0.25"
          )
          .from(
            ".footer-text",
            {
              y: 24,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.4"
          )
          .from(
            ".contact-links a",
            {
              y: 24,
              opacity: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.35"
          )
          .from(
            ".footer-bottom",
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
            },
            "-=0.25"
          );
      });

      // Desktop-only nav link entrance so mobile hidden menu stays clean
      mm.add("(min-width: 651px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(".nav-links a", {
          y: -14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          delay: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", handleLoad);
      return () => {
        window.removeEventListener("load", handleLoad);
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="site-wrapper">
      <div className="scroll-progress" aria-hidden="true" />

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          INSPIRE<span>BLISS.</span>
        </a>

        <input type="checkbox" id="menu-toggle" ref={menuToggleRef} />

        <label htmlFor="menu-toggle" className="menu-icon">
          <span></span>
          <span></span>
          <span></span>
        </label>

        <div className="nav-links">
          <a href="#home" onClick={closeMobileMenu}>Home</a>
          <a href="#about" onClick={closeMobileMenu}>About</a>
          <a href="#events" onClick={closeMobileMenu}>Events</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
          <a href="#contact" className="mobile-contact" onClick={closeMobileMenu}>
            Let's Talk ↗
          </a>
        </div>

        <a href="#contact" className="nav-btn">
          Let's Talk ↗
        </a>
      </nav>

      {/* HOME */}
      <section id="home" className="hero">
        <div className="hero-bg" aria-hidden="true" />

        <div className="hero-parallax">
          <div className="hero-content">
            <p className="tagline">INSPIREBLISS EVENTS</p>

            <h1>
              <span className="line-mask">
                <span className="line-inner">WE CREATE</span>
              </span>
              <span className="line-mask">
                <span className="line-inner">
                  <span className="gold-text">UNFORGETTABLE</span>
                </span>
              </span>
              <span className="line-mask">
                <span className="line-inner">EXPERIENCES.</span>
              </span>
            </h1>

            <p className="hero-text">
              We turn ideas into extraordinary experiences through
              creative planning, flawless execution and unforgettable events.
            </p>

            <a href="#events" className="main-btn">
              Explore Our Events ↗
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>CREATIVE IDEAS. PERFECT EXECUTION.</span>
          <span className="scroll-cue">SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about section">
        <p className="section-label">WHO WE ARE</p>

        <h2>
          <span className="line-mask">
            <span className="line-inner">WE MAKE EVERY</span>
          </span>
          <span className="line-mask">
            <span className="line-inner">
              <span className="gold-text">MOMENT SPECIAL.</span>
            </span>
          </span>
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
              EVENTS WE <span className="gold-text">CREATE.</span>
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
          <span className="line-mask">
            <span className="line-inner">HAVE AN EVENT</span>
          </span>
          <span className="line-mask">
            <span className="line-inner">
              <span className="gold-text">IN MIND?</span>
            </span>
          </span>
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
    </div>
  );
}

export default App;
