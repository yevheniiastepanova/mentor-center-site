import "./Stats.css";
import imgHands from "../assets/images/hands.png";
import imgGirls from "../assets/images/meetups.png";
import imgBW from "../assets/images/attendees.png";

export default function Stats() {
  return (
    <section className="stats">

      {/* ВЕРХНЯЯ КАРТИНКА */}
      <div className="stats-top">
        <img src={imgGirls} className="stats-top-img" alt="" />

        <div className="top-dots">
          {[...Array(120)].map((_, i) => (
            <span className="stats-dot" key={i}></span>
          ))}
        </div>

        <div className="top-line"></div>
      </div>

      {/* Левый вертикальный текст */}
      <p className="side-text">We are here.</p>

      {/* НИЖНИЙ БЛОК */}
      <div className="stats-grid">

        {/* 64 */}
        <div className="stats-item">
          <p className="num">64</p>
          <p className="label">D&I Meetups Held</p>
          <div className="pattern">
            {[...Array(120)].map((_, i) => (
              <span className="stats-dot" key={i}></span>
            ))}
          </div>
          <img src={imgHands} alt="" className="stats-photo" />
        </div>

        {/* 400 центр */}
        <div className="stats-item center">
          <p className="num">400</p>
          <p className="label">Attendees</p>
        </div>

        {/* 22 */}
        <div className="stats-item">
          <p className="num">22</p>
          <p className="label">Sponsors</p>
          <div className="pattern right">
            {[...Array(120)].map((_, i) => (
              <span className="stats-dot" key={i}></span>
            ))}
          </div>
          <img src={imgBW} alt="" className="stats-photo" />
        </div>

      </div>
    </section>
  );
}
