import { useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiBox, FiCommand, FiHexagon, FiMove } from "react-icons/fi";
import Sculpture from "./Sculpture";
import { useMotionPreference } from "./MotionProvider";
import "./hero.css";

const forms = [
  { label: "Create", name: "Torus knot", icon: FiCommand },
  { label: "Connect", name: "Orbital rings", icon: FiHexagon },
  { label: "Build", name: "Modular cube", icon: FiBox },
];

function AgentCursor({ label, variant }) {
  return (
    <span className={`lab-cursor ${variant}`} aria-hidden="true">
      <svg width="22" height="25" viewBox="0 0 22 25" fill="currentColor">
        <path d="M2 2L20 12L11 14L7 23Z" stroke="var(--cursor-edge)" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span>{label}</span>
    </span>
  );
}

export default function Hero() {
  const [mode, setMode] = useState(0);
  const { paused } = useMotionPreference();

  return (
    <section id="home" className="lab-hero" aria-labelledby="hero-title">
      <div className="container lab-hero-layout">
        <div className="lab-intro">
          <p className="lab-availability"><i aria-hidden="true" />Open to opportunities</p>
          <h1 id="hero-title">Abhishek <span>Shelke.</span></h1>
          <p className="lab-role">Software developer based in India.</p>
          <p className="lab-summary">I build backend systems, mobile apps, and AI tools for problems like tracking a delivery or finding an answer in a document.</p>
          <div className="lab-links">
            <a href="#projects" className="lab-primary">View selected work <FiArrowDown aria-hidden="true" /></a>
            <a href="https://github.com/abhishelke1" target="_blank" rel="noopener noreferrer" className="lab-github">GitHub <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="lab-scene">
          <div className="lab-board">
            <div className="lab-board-caption">
              <span><i aria-hidden="true" /> Form study</span>
              <span aria-live="polite">{forms[mode].name}</span>
            </div>
            <Sculpture mode={mode} paused={paused} />
            <div key={mode} className="lab-agents" aria-hidden="true">
              <div className="lab-frame"><i /><i /><i /><i /></div>
              <div className="lab-surface-pass" />
              <AgentCursor variant="geometry" label="Geometry" />
              <AgentCursor variant="material" label="Material" />
            </div>
          </div>
          <div className="lab-scene-footer">
            <div className="lab-modes" role="group" aria-label="Change sculpture form">
              {forms.map(({ label, icon: Icon }, i) => (
                <button key={label} type="button" onClick={() => setMode(i)} aria-pressed={mode === i}>
                  <Icon aria-hidden="true" />{label}
                </button>
              ))}
            </div>
            <span className="lab-drag"><FiMove aria-hidden="true" />Drag to rotate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
