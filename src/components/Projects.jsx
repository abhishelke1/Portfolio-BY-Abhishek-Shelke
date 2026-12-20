import { useState } from "react";
import {
  FiArrowUpRight,
  FiList,
  FiGrid,
  FiGithub,
  FiGlobe,
} from "react-icons/fi";
import { github, projects, email } from "../data/projects";
import Dialog from "./Dialog";
import ProjectVisual from "./ProjectVisual";
import "./projects.css";

function ProjectLinks({ project }) {
  if (!project.repository)
    return (
      <div className="links">
        <a
          className="pill"
          href={
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent("Question about " + project.name)
          }
        >
          Ask about this project
        </a>
      </div>
    );
  return (
    <div className="links">
      {project.live && (
        <a
          className="pill"
          href={project.live}
          target="_blank"
          rel="noreferrer"
        >
          <FiGlobe />
          Visit site
        </a>
      )}
      <a
        className={project.live ? "resume" : "pill"}
        href={github + "/" + project.repository}
        target="_blank"
        rel="noreferrer"
      >
        <FiGithub />
        View code
      </a>
    </div>
  );
}

function CaseStudy({ project, onClose }) {
  return (
    <Dialog title={project.name} onClose={onClose}>
      <div className="kind">{project.kind}</div>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <div className="tags">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <h3>What I built</h3>
      <p>{project.detail}</p>
      <p>{project.decision}</p>
      <ProjectLinks project={project} />
    </Dialog>
  );
}

const categories = ["All", ...new Set(projects.map((p) => p.category))];
export default function Projects() {
  const [selected, select] = useState(null);
  const [all, setAll] = useState(false);
  const [filter, filterBy] = useState("All");
  return (
    <section
      className="wrap work reveal"
      id="projects"
      aria-labelledby="work-title"
    >
      <div className="section-head">
        <h2 id="work-title">
          {all ? "All projects" : "Selected work"}
          <span>.</span>
        </h2>
        <button
          className="swap"
          onClick={() => {
            setAll(!all);
            filterBy("All");
          }}
        >
          {all ? (
            <>
              <FiGrid />
              Selected work
            </>
          ) : (
            <>
              <FiList />
              All projects ({projects.length})
            </>
          )}
        </button>
      </div>
      {all ? (
        <div className="archive">
          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={filter === c}
                onClick={() => filterBy(c)}
              >
                {c}
              </button>
            ))}
          </div>
          {projects
            .filter((p) => filter === "All" || p.category === filter)
            .map((p) => (
              <button
                className="row"
                key={p.id}
                aria-haspopup="dialog"
                onClick={() => select(p)}
              >
                <strong>{p.name}</strong>
                <span>{p.kind}</span>
                <small>{p.stack.slice(0, 3).join(" · ")}</small>
                <FiArrowUpRight />
              </button>
            ))}
        </div>
      ) : (
        <div className="grid">
          {projects.slice(0, 3).map((p) => (
            <article key={p.id}>
              <button
                className="project"
                aria-label={"Read about " + p.name}
                aria-haspopup="dialog"
                onClick={() => select(p)}
              >
                <ProjectVisual id={p.id} />
                <span className="project-name">
                  {p.name}
                  <FiArrowUpRight />
                </span>
              </button>
              <p>{p.description}</p>
              <div className="project-links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">
                    <FiGlobe />
                    Live site
                  </a>
                )}
                <a
                  href={github + "/" + p.repository}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiGithub />
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
      {selected && (
        <CaseStudy project={selected} onClose={() => select(null)} />
      )}
    </section>
  );
}
