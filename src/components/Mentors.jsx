import "./Mentors.css";
import mentorDesk from "../assets/images/mentor-at-desk.png";
import mentorStanding from "../assets/images/mentor-standing.png";

export default function Mentors() {
  return (
    <section className="mentors">

      {/* Левый блок */}
      <div className="mentors-left">

        <p className="programs-outline">Programs</p>

        <div className="mentors-title-block">
          <h2 className="mentors-title">Mentor Center</h2>
          <div className="circle">
            <span>Explore</span>
          </div>
          <div className="dot"></div>
        </div>

        <div className="left-links">
          <p className="outline">Contact Us</p>
          <p className="outline">Directory</p>
        </div>
      </div>

      {/* Правый блок */}
      <div className="mentors-right">

        <div className="text-block">
          <h3>Education By A Mentor</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Pellentesque accumsan mauris, sed vehicula lacus tincidunt sit amet.
            Praesent fermentum nisl at orci pharetra, a tincidunt odio ultricies.
            Fusce at ligula nec nunc volutpat semper et non arcu.
          </p>

          <div className="arrows">
            <button>{`←`}</button>
            <button>{`→`}</button>
          </div>
        </div>

        <div className="mentors-images">
          <img
            src={mentorDesk}
            alt="Mentor at desk"
            className="img-desk"
          />
          <img
            src={mentorStanding}
            alt="Mentor standing"
            className="img-standing"
          />
        </div>
      </div>
    </section>
  );
}
