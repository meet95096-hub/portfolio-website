import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="hero-greeting">Hi there, I'm</span>
          <h1 className="hero-title">Meet Patel.</h1>
          <h2 className="hero-subtitle">I build things for the web.</h2>
          <p className="hero-desc" style={{ marginBottom: '2rem', color: 'var(--text-muted)', maxWidth: '500px' }}>
            I'm a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building responsive, scalable full-stack web applications.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Get In Touch
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div 
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '300px',
          height: '300px',
          background: 'var(--primary)',
          filter: 'blur(100px)',
          opacity: 0.2,
          borderRadius: '50%',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '250px',
          height: '250px',
          background: 'var(--secondary)',
          filter: 'blur(100px)',
          opacity: 0.2,
          borderRadius: '50%',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
    </section>
  );
};

export default Hero;
