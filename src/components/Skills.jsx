const skills = [
  {
    title: "Backend & infrastructure",
    description: "APIs, databases, and the connections that keep a product running.",
    tools: ["Java / Spring Boot", "Node.js", "Python / FastAPI", "PostgreSQL", "Redis", "Docker"],
  },
  {
    title: "Mobile & interfaces",
    description: "Clear interfaces and interactions built around the person using them.",
    tools: ["Kotlin", "Java", "Android SDK", "Jetpack", "Firebase", "Material Design"],
  },
  {
    title: "Data & applied AI",
    description: "Turning raw information into predictions, answers, and decisions.",
    tools: ["Pandas / NumPy", "SQL", "XGBoost", "LangChain", "ChromaDB", "Power BI"],
  },
];

export default function Skills() {
  return (
    <section className="profile-skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="profile-headline">My toolkit<span>.</span></h2>
        <div className="profile-disciplines">
          {skills.map(({ title, description, tools }) => (
            <article className="profile-discipline" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul aria-label={`Tools for ${title}`}>
                {tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="profile-credits">
          <h3 className="profile-kicker">Recognition</h3>
          <ul>
            <li>OpenEnv AI Hackathon <strong>Finalist</strong></li>
            <li>Technova S2 <strong>Finalist</strong></li>
            <li>HackerRank <strong>5★ Python &amp; Java</strong></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
