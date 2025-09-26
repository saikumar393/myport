const projects = [
  { title: "Portfolio Website", description: "A personal website built with React and CSS.", link: "#" },
  { title: "E-commerce App", description: "A full-stack MERN e-commerce application.", link: "#" },
  { title: "Blog Platform", description: "A blogging platform with authentication and CRUD features.", link: "#" },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project, i) => (
          <div key={i} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link}>View Project →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
