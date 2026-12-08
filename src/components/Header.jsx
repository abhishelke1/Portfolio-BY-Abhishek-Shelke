import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX, FiPause, FiPlay } from "react-icons/fi";
import { useMotionPreference } from "./MotionProvider";

const sections = [
  ["projects", "Work"],
  ["about", "About"],
  ["skills", "Toolkit"],
  ["contact", "Contact"],
];

export function Wordmark({ onClick }) {
  return (
    <a className="site-brand" href="#home" aria-label="Abhishek Shelke, home" onClick={onClick}>
      <span className="site-mark" aria-hidden="true">AS</span>
      <span>Abhishek Shelke</span>
    </a>
  );
}

export default function Header() {
  const { paused, toggle } = useMotionPreference();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const opener = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const visibleSections = Array.from(document.querySelectorAll("main section[id]"));
    const updateSection = () => {
      const marker = window.innerHeight * 0.32;
      const current = visibleSections.findLast(section => section.getBoundingClientRect().top <= marker);
      setActive(current?.id || "");
    };
    const observer = new IntersectionObserver(updateSection, { rootMargin: "-31% 0px -67% 0px" });
    visibleSections.forEach(section => observer.observe(section));
    updateSection();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = event => {
      if (event.key === "Escape") {
        setOpen(false);
        opener.current?.focus();
      }
    };
    const closeOnOutsidePress = event => {
      if (!header.current?.contains(event.target)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 741px)");
    const closeOnResize = () => { if (wide.matches) setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    wide.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      wide.removeEventListener("change", closeOnResize);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="container site-masthead">
        <Wordmark onClick={() => setOpen(false)} />
        <div className="masthead-controls">
          <button className="motion-control" onClick={toggle}
                  aria-label={paused ? "Resume animations" : "Pause animations"}
                  title={paused ? "Resume animations" : "Pause animations"}>
            {paused ? <FiPlay /> : <FiPause />}<span>Motion {paused ? "off" : "on"}</span>
          </button>
          <button className="menu-control" ref={opener} aria-label={open ? "Close navigation" : "Open navigation"}
                  aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="main-nav" className={open ? "masthead-links is-open" : "masthead-links"} aria-label="Main navigation">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
               onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
