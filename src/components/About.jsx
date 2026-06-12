const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
            <p>
              Hello! My name is Meet Patel and I enjoy creating things that live on the internet. 
              My interest in web development started back when I decided to try editing custom Tumblr 
              themes — turns out hacking together HTML & CSS taught me a lot about HTML & CSS!
            </p>
            <p>
              Fast-forward to today, and I've had the privilege of working at an advertising agency, 
              a start-up, a huge corporation, and a student-led design studio. My main focus these days 
              is building accessible, inclusive products and digital experiences for a variety of clients.
            </p>
            <p>
              When I'm not at the computer, I'm usually hanging out with friends, reading, or playing 
              sports. I'm always looking for new opportunities to learn and grow.
            </p>
          </div>
          <div className="about-image">
            <div 
              style={{
                width: '100%',
                aspectRatio: '1',
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '4rem',
                fontWeight: 'bold'
              }}
            >
              MP
            </div>
            {/* A real image could go here, replacing the initial placeholder */}
            {/* <img src="/profile.jpg" alt="Meet Patel" /> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
