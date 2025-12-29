// src/App.jsx
import Header from "./components/Header";
import Hero from "./components/Hero";
import EmSection from "./components/EmSection";
import Mentors from "./components/Mentors";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

import "./App.css";

export default function App() {
  return (
    <div className="app-wrapper">
      {/* HEADER — full width */}
      <Header />

      {/* HERO — full width, но внутри 1376px контейнер */}
      <Hero />

      <EmSection />

      {/* MAIN CONTENT — 1376px container */}
      <main className="main-content">
        <Mentors />
        <Stats />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
