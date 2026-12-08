import { FiArrowUpRight } from "react-icons/fi";
import "./profile.css";

export default function About() {
  return (
    <section className="profile-about" id="about" aria-labelledby="about-title">
      <div className="container profile-spread">
        <div>
          <p className="profile-kicker">About me</p>
          <h2 id="about-title" className="profile-headline">
            Curious by nature.<br />Builder by choice<span>.</span>
          </h2>
        </div>
        <div className="profile-bio">
          <p className="profile-intro">
            I’m Abhishek Shelke, an engineering student and developer based in India.
            I like figuring out how things work and finding ways to make them work better.
          </p>
          <p>
            My projects take me from backend systems to mobile experiences and applied AI.
            I care about a clear interface, a reliable API, and code the next person can understand.
          </p>
          <a className="profile-inline-link" href="https://www.linkedin.com/in/abhishek-shelke-it/"
             target="_blank" rel="noopener noreferrer">
            More about me on LinkedIn <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
