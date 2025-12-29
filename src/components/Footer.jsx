// src/components/Footer.jsx
import "./Footer.css";
import imgHands from "../assets/images/team.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-image-wrapper">
        <img src={imgHands} alt="Team" className="footer-image" />
        <div className="footer-overlay" />

        {/* ЛЕВЫЙ ТЕКСТ */}
        <div className="footer-left">
          <p className="company-title">Company Name Changed</p>
          <p>San Diego, CA</p>
          <p>(619) 689-8100</p>
          <p>loremipsum.dolor@gmail.com</p>
          <p className="company-note">
            Lorem ipsum dolor sit amet, consectetur.
          </p>
        </div>

        {/* ЦЕНТР (Em.) */}
        <div className="footer-right">
          <h2 className="footer-logo">
            Em<span>.</span>
          </h2>
          <p className="footer-subtitle">we are here</p>
        </div>
      </div>
    </footer>
  );
}
