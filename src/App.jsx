import Header, { Wordmark } from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Wordmark />
          <small>© {new Date().getFullYear()} Abhishek Shelke</small>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}
