// src/components/Hero.jsx
import "./Hero.css";
import heroImg from "../assets/images/hero-bg.png";
import facebookIcon from "../assets/images/facebook.png";
import instagramIcon from "../assets/images/instagram.png";
import elSearchIcon from "../assets/images/el_search-alt.png";


export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        {/* Основной фрейм */}
        <div className="hero-image-wrap">
          <img src={heroImg} alt="Hero" className="hero-image" />

          {/* затемнение */}
          <div className="hero-gradient" />

          {/* ОБЁРТКА ТОЛЬКО ДЛЯ ЛЕВОГО ТЕКСТА */}
          <div className="hero-main-wrapper">
            <div className="hero-main">
              <h1 className="hero-title">
                Really <br />
                Cool Websites <br />
                From App To Match
              </h1>

              <p className="hero-subtitle">
                Consistent Support. Opportunity. Access to <br />
                Resources.
              </p>

              <button className="hero-btn">LEARN MORE</button>
            </div>
          </div>

          {/* КАРТОЧКА + ИКОНКИ */}
          <div className="hero-overlay">
            <div className="hero-right">
              {/* Белая карточка */}
              <div className="hero-card">
                <h2 className="hero-card-title">
                  About App To Match <br />
                  Apps and Websites
                </h2>

                <p className="hero-card-text">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem
                  ipsum dolor sit amet, consectetur adipiscing elit.
                </p>

                {/* Пилюля */}
                <div className="hero-search-pill">
                  <div className="hero-search-select">
                    <span>Virtual Mentorships Network</span>
                    <span className="hero-search-select-arrow">▾</span>
                  </div>

                  <div className="hero-search-divider" />

                  <div className="hero-search-input">
                    <input
                      type="text"
                      placeholder="What do you need help with?"
                    />
                    <button className="hero-search-circle" aria-label="Search">
  <img src={elSearchIcon} alt="search" />
</button>

                  </div>
                </div>
              </div>

              {/* ИКОНКИ СПРАВА */}
              <div className="hero-social">
                <img src={facebookIcon} alt="facebook" className="social-icon" />
                <img src={instagramIcon} alt="instagram" className="social-icon" />
              </div>
            </div>
          </div>

          {/* ДВЕ ЧЕРТОЧКИ над We are here */}
          <div className="hero-vertical-bars">
            <div className="hero-vertical-bar" />
            <div className="hero-vertical-bar" />
          </div>

          {/* ВЕРТИКАЛЬНЫЙ ТЕКСТ We are here */}
          {/* ДВЕ ЧЁРТОЧКИ (размещены над текстом) */}
<div className="hero-lines">
  <div className="hero-line"></div>
  <div className="hero-line"></div>
</div>

{/* ВЕРТИКАЛЬНЫЙ ТЕКСТ */}
<div className="hero-vertical-text-wrap">
  <span>We are here.</span>
</div>


          {/* Декор рамки */}
          <div className="hero-frame hero-frame-top" />
          <div className="hero-frame hero-frame-right" />
          <div className="hero-frame hero-frame-bottom" />
          <div className="hero-frame hero-frame-bottom-right" />
        </div>
      </div>
    </section>
  );
}
