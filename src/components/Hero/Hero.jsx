import "./Hero.css";
import { useState, useEffect, useRef } from "react";
import slides from "../CarouselData";

const SLIDE_DURATION = 3000;

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slide = slides[currentSlide];

  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [currentSlide, isPaused]);

  return (
    <section
      className="hero"
      style={{ "--accent": slide.accent }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-glow" style={{ background: slide.accent }} />

      <div className="hero-text" key={slide.id}>
        <p className="featured">Featured Album</p>
        <h1>{slide.title}</h1>
        <h3>{slide.artist}</h3>
        <p>{slide.description}</p>

        <div className="hero-buttons">
          <button className="play-btn">
            <i className="ri-play-fill"></i>
            Play Now
          </button>
          <button className="save-btn">
            <i className="ri-heart-line"></i>
            Save
          </button>
        </div>
      </div>

      <div className="hero-image" key={`img-${slide.id}`}>
        <img src={slide.image} alt={slide.title} />
      </div>

      <div className="dots">
        {slides.map((item, index) => (
          <button
            key={item.id}
            className={`dot ${index === currentSlide ? "active-dot" : ""}`}
            onClick={() => setCurrentSlide(index)}
          >
            {index === currentSlide && !isPaused && (
              <span
                className="dot-progress"
                style={{ animationDuration: `${SLIDE_DURATION}ms` }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

export default Hero;



