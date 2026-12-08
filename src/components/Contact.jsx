import { FiArrowUpRight } from "react-icons/fi";

export default function Contact() {
  return (
    <section className="profile-contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="profile-contact-meta">
          <span>Contact</span>
          <span className="profile-availability">Open to opportunities</span>
        </div>
        <h2 id="contact-title">Let’s talk<span>.</span></h2>
        <div className="profile-contact-links">
          <p>Have a role in mind or a problem worth building for? I’d love to hear what you’re working on.</p>
          <div>
            <a className="profile-contact-cta" href="https://www.linkedin.com/in/abhishek-shelke-it/"
               target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="profile-inline-link" href="https://github.com/abhishelke1"
               target="_blank" rel="noopener noreferrer">
              GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
