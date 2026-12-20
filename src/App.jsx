import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import Header, { Mark } from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import { useMotionPreference } from "./components/MotionProvider";

export default function App() {
  const { paused } = useMotionPreference();
  const [lab, setLab] = useState(false);
  useEffect(() => {
    if (paused || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("in-view");
            observer.unobserve(target);
          }
        }),
      { threshold: 0.04 },
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => {
      el.classList.add("observe");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      elements.forEach((el) => el.classList.remove("observe"));
    };
  }, [paused]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero lab={lab} setLab={setLab} />
        <Projects />
        <About openLab={() => setLab(true)} />
        <Contact />
      </main>
      <footer className="wrap">
        <Mark />
        <small>© {new Date().getFullYear()} Abhishek Shelke</small>
        <a href="#home">
          Back to top <FiArrowUp aria-hidden="true" />
        </a>
      </footer>
    </>
  );
}
