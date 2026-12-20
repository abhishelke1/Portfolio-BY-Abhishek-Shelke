import { useState, useRef, useEffect } from "react";
import {
  FiCopy,
  FiCheck,
  FiGithub,
  FiLinkedin,
  FiDownload,
} from "react-icons/fi";
import { email, linkedin, github, resume } from "../data/projects";

export default function Contact() {
  const [status, setStatus] = useState("");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Select the email address to copy it.");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2500);
  }
  return (
    <section
      id="contact"
      className="wrap contact reveal"
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title">
        Get in touch<span>.</span>
      </h2>
      <p>
        Looking for a full-stack intern? I'd love to hear what your team is
        building.
      </p>
      <div className="mail">
        <a href={"mailto:" + email}>{email}</a>
        <button aria-label="Copy email address" onClick={copy}>
          {status === "Copied!" ? <FiCheck /> : <FiCopy />}
        </button>
        <small role="status">{status}</small>
      </div>
      <div className="links">
        <a href={github} target="_blank" rel="noreferrer">
          <FiGithub />
          GitHub
        </a>
        <a href={linkedin} target="_blank" rel="noreferrer">
          <FiLinkedin />
          LinkedIn
        </a>
        <a href={resume} download>
          <FiDownload />
          Résumé
        </a>
      </div>
    </section>
  );
}
