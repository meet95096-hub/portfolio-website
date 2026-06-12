import { ExternalLink, GitBranch } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive dashboard for managing online store operations. Features real-time sales tracking, inventory management, and user analytics.',
      tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      github: '#',
      live: '#'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool with drag-and-drop functionality, real-time updates, and team collaboration features.',
      tech: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
      github: '#',
      live: '#'
    },
    {
      title: 'Weather Forecast App',
      description: 'A responsive weather application that provides accurate forecasts, interactive maps, and detailed climate data based on location.',
      tech: ['JavaScript', 'HTML5', 'CSS3', 'OpenWeather API'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="grid-3">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass">
              <div className="project-image">
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: `linear-gradient(${135 + index * 45}deg, var(--primary), var(--secondary))`,
                  opacity: 0.8
                }}></div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-links">
                  <a href={project.github} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    <GitBranch size={16} /> Code
                  </a>
                  <a href={project.live} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    <ExternalLink size={16} /> Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
