import { Code2, Database, Layout, Smartphone, Server, FileJson, GitBranch, Terminal } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'React', icon: <Code2 /> },
    { name: 'JavaScript (ES6+)', icon: <FileJson /> },
    { name: 'HTML5 & CSS3', icon: <Layout /> },
    { name: 'Node.js', icon: <Server /> },
    { name: 'MongoDB', icon: <Database /> },
    { name: 'Responsive Design', icon: <Smartphone /> },
    { name: 'Git & GitHub', icon: <GitBranch /> },
    { name: 'Command Line', icon: <Terminal /> },
  ];

  return (
    <section id="skills" className="section" style={{ background: 'var(--surface)', backdropFilter: 'blur(10px)' }}>
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card glass">
              <div className="skill-icon">
                {skill.icon}
              </div>
              <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
