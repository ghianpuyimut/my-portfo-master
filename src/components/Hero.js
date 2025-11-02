import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section">
      {/* decorative bubbles (pure html/svg) */}
      <div className="bubbles" aria-hidden="true">
        <span className="bubble b1" />
        <span className="bubble b2" />
        <span className="bubble b3" />
        <span className="bubble b4" />
        <span className="bubble b5" />
      </div>

      <div className="hero-content" role="banner">
        <h1 className="hero-title">
          Hello, I am <span className="hero-name">Ghׁׅ֮ꪱׁׅɑׁׅ֮ꪀׁׅ Zɑׁׅ֮ꪀׁׅꪀׁׅυׁׅϐׁׅ֒ɑׁׅ֮ 🧜‍♀️</span>
        </h1>
        <p className="hero-sub">
          I am a student at SMKN 1 Probolinggo majoring in software engineering and am also a writer.
        </p>
        <a href="#projects" className="hero-btn" role="button" aria-label="About me">
          See about me
        </a>
      </div>

      {/* subtle wave SVG at bottom */}
      <svg className="wave" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,20 C300,120 600,0 1200,60 L1200,120 L0,120 Z" />
      </svg>
    </section>
  );
}
