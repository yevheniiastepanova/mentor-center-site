// src/components/Header.jsx
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo */}
        <div className="logo">
          App<span>.</span>
        </div>

        {/* Navigation */}
        <nav className="nav">
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Directory</li>
            <li>Programs</li>
            <li>Contact Us</li>
          </ul>
        </nav>

        {/* Support link */}
        <div className="support">Support Us</div>

        {/* Burger for mobile (пока без логики) */}
        <button className="burger" aria-label="Open menu">
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
