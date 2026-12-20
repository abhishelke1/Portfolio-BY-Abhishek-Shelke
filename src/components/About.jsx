import { FiBox } from "react-icons/fi";
import Skills from "./Skills";
import "./profile.css";

export default function About({ openLab }) {
  return (
    <section id="about" className="wrap bio reveal" aria-labelledby="bio-title">
      <figure>
        <img
          width="400"
          height="460"
          loading="lazy"
          src={import.meta.env.BASE_URL + "abhishek.webp"}
          alt="Abhishek Shelke"
        />
        <figcaption>Abhishek Shelke</figcaption>
      </figure>
      <div>
        <h2 id="bio-title">
          About me<span>.</span>
        </h2>
        <p>
          I'm a final-year IT student at Sanjivani College of Engineering,
          graduating in May 2027. I'm looking for a full-stack engineering
          internship.
        </p>
        <p>
          I like turning everyday tasks into software. For The Metal Experts, I
          built a way to request a quote in the customer's own language. For
          Vitthaldas, I made it possible to update jewellery prices across the
          whole catalogue by changing a single metal rate.
        </p>
        <Skills />
        <button className="swap" aria-haspopup="dialog" onClick={openLab}>
          <FiBox />
          Play with my 3D experiments
        </button>
      </div>
    </section>
  );
}
