// src/components/EmSection.jsx
import "./EmSection.css";

export default function EmSection() {
  return (
    <section className="em-section">
      
      <h2 className="em-title">Em.</h2>

      {/* ← исправлено: было em-text, теперь em-subtext */}
      <p className="em-subtext">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>

      <button className="em-btn">EXPLORE</button>
    </section>
  );
}
