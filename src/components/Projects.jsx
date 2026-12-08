import { useState } from "react";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { projects } from "../data/projects";
import ProjectVisual from "./ProjectVisual";
import "./projects.css";

const filters = ["All work", "Backend", "AI & Data", "Product"];
const github = "https://github.com/abhishelke1";

function WorkEntry({ project }) {
  const repository = `${github}/${project.repository}`;
  return (
    <article className="work-entry">
      <a
        className="work-preview"
        href={repository}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Explore ${project.name} on GitHub`}
      >
        <ProjectVisual type={project.id} />
        <span className="work-preview-arrow" aria-hidden="true"><FiArrowUpRight /></span>
      </a>
      <div className="work-classification">
        <span>{project.kind}</span>
        <span aria-label={`Project ${project.number}`}>/{project.number}</span>
      </div>
      <h3>{project.name}</h3>
      <p className="work-description">{project.description}</p>
      <ul className="work-stack" aria-label="Technologies and disciplines">
        {project.stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="work-entry-actions">
        <details>
          <summary>Behind the build <FiPlus aria-hidden="true" /></summary>
          <div className="work-detail">
            <p>{project.detail}</p>
            <span>{project.focus}</span>
          </div>
        </details>
        <a href={repository} target="_blank" rel="noopener noreferrer">
          {project.linkLabel || "View code"} <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All work");
  const visible = projects.filter(
    (project) => filter === "All work" || project.category === filter,
  );

  return (
    <section className="container work-index" id="projects" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">Selected work<span aria-hidden="true">.</span></h2>
        <a className="work-repos" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          All repositories <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="work-toolbar" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {visible.length} {filter === "All work" ? "" : filter} {visible.length === 1 ? "project" : "projects"}
      </p>
      <div className="work-list">
        {visible.map((project) => <WorkEntry key={project.id} project={project} />)}
      </div>
    </section>
  );
}
