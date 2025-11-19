import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-kicker">
          <span>HELLO FUTURE LYFT DRIVER OF</span>
          <a href="#" className="hero-location">
            PORTLAND
          </a>
        </p>
        <h1 className="hero-title">
          Hey PDX, sign up today and be your own boss.
        </h1>
        <div className="hero-inputs">
          <input
            type="text"
            className="hero-input"
            placeholder="First name"
            aria-label="First name"
          />
          <input
            type="text"
            className="hero-input"
            placeholder="Last name"
            aria-label="Last name"
          />
        </div>
        <div className="hero-actions">
          <button className="hero-cta">Apply to drive</button>
          <a href="#" className="hero-link">
            See requirements
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;