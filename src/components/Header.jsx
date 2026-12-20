import { useEffect, useState, useRef } from "react";
import { FiMenu, FiX, FiDownload, FiPause, FiPlay } from "react-icons/fi";
import { useMotionPreference } from "./MotionProvider";
import { resume } from "../data/projects";

export function Mark() {
  return (
    <a className="mark" href="#home" aria-label="Abhishek Shelke, home">
      <svg width="58" height="38" viewBox="0 0 65 38" aria-hidden="true">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M0 34 14 4H23L33 34H24L22 28H11L8 34ZM14 21H20L18 13Z"
        />
        <path
          d="M50 12C47 5 33 6 33 13C33 20 49 16 49 25C49 32 36 34 31 27"
          stroke="currentColor"
          strokeWidth="7"
          fill="none"
        />
        <circle cx="59" cy="30" r="4.1" fill="var(--orange)" />
      </svg>
    </a>
  );
}
export default function Header() {
  const { paused, toggle } = useMotionPreference();
  const motionLabel = paused ? "Play animations" : "Pause animations";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menu = useRef(null);
  const nav = useRef(null);
  useEffect(() => {
    if (open) nav.current.querySelector("a").focus();
  }, [open]);
  useEffect(() => {
    const update = () => {
      const section = [...document.querySelectorAll("main > section")]
        .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.33)
        .pop();
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 5
          ? "contact"
          : section?.id || "home",
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          menu.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap top"
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        <Mark />
        <nav
          ref={nav}
          id="nav"
          className={open ? "expanded" : ""}
          aria-label="Main"
        >
          {["Home", "Work", "About", "Contact"].map((name, i) => {
            const id = ["home", "projects", "about", "contact"][i];
            return (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
              >
                {name}
              </a>
            );
          })}
        </nav>
        <div className="tools">
          <button
            className="motion"
            onClick={toggle}
            aria-label={motionLabel}
            title={motionLabel}
          >
            {paused ? <FiPlay /> : <FiPause />}
          </button>
          <a className="resume" href={resume} target="_blank" rel="noreferrer">
            <FiDownload />
            Résumé
          </a>
        </div>
        <button
          className="menu"
          ref={menu}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
