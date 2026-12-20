import { useState } from "react";
import { FiPause, FiPlay, FiArrowDown } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { github, linkedin } from "../data/projects";
import Dialog from "./Dialog";
import Sculpture from "./Sculpture";
import { useMotionPreference } from "./MotionProvider";
import "./hero.css";
import "./lab.css";

function Playground({ onClose }) {
  const [mode, setMode] = useState(0);
  const { paused, toggle } = useMotionPreference();
  return (
    <Dialog title="3D playground" className="playground" onClose={onClose}>
      <h2>
        3D playground<span>.</span>
      </h2>
      <div className="stage">
        <Sculpture paused={paused} mode={mode} />
      </div>
      <p>Drag or use the arrow keys to rotate.</p>
      <p className="fallback-text">
        Static preview. This browser couldn’t load WebGL.
      </p>
      <div className="controls">
        {["Knot", "Orbit", "Cube"].map((label, i) => (
          <button
            aria-pressed={mode === i}
            onClick={() => setMode(i)}
            key={label}
          >
            {label}
          </button>
        ))}
        <button
          aria-label={paused ? "Play animations" : "Pause animations"}
          onClick={toggle}
        >
          {paused ? <FiPlay /> : <FiPause />}
        </button>
      </div>
    </Dialog>
  );
}

export default function Hero({ lab, setLab }) {
  return (
    <section className="hero wrap" id="home" aria-labelledby="name">
      <div className="intro">
        <div className="available">Open to internships</div>
        <h1 id="name">
          Abhishek
          <svg className="rays" viewBox="0 0 64 66" aria-hidden="true">
            <path d="M7 29Q9 16 14 4M24 38Q38 21 50 14M33 55Q44 51 60 52" />
          </svg>
          <br />
          Shelke<span>.</span>
        </h1>
        <p>
          <strong>Full-stack developer</strong> based in Pune, India. <br />I
          build web apps with React, Node.js and Python.
        </p>
        <div className="hero-actions">
          <a className="pill" href="#projects">
            View my work <FiArrowDown />
          </a>
          <a
            className="social"
            href={github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            className="social"
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
      <button
        className="desk"
        aria-label="Open interactive 3D playground"
        aria-haspopup="dialog"
        onClick={() => setLab(true)}
      >
        <img
          width="1536"
          height="1024"
          fetchPriority="high"
          src={import.meta.env.BASE_URL + "workstation.webp"}
          alt="A smiling retro computer with an orange keyboard, a plant and coffee"
        />
        <svg viewBox="0 0 768 512" aria-hidden="true" className="blink">
          <defs>
            <linearGradient id="crt">
              <stop stopColor="#34281d" />
              <stop offset=".5" stopColor="#281f19" />
              <stop offset="1" stopColor="#201914" />
            </linearGradient>
          </defs>
          <g fill="url(#crt)">
            <rect x="308" y="108" width="95" height="26" />
            <rect x="308" y="140" width="95" height="19" />
          </g>
        </svg>
        <span className="note">
          Click me!
          <svg viewBox="0 0 96 60" aria-hidden="true">
            <path d="M92 6Q76 51 44 37C22 27 55 12 54 34Q51 59 5 46M15 38L4 46L15 56" />
          </svg>
        </span>
      </button>
      {lab && <Playground onClose={() => setLab(false)} />}
    </section>
  );
}
