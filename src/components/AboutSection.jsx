import React from "react";

const AboutSection = () => {
  return (
    <section className="container about-page">
      <div className="about-hero" style={{ backgroundImage: "url('https://source.unsplash.com/1600x400/?travel,pakistan')", backgroundSize: 'cover', backgroundPosition: 'center', padding: '100px 0', color: 'white', textAlign: 'center', borderRadius: '10px' }}>
        <h1>Discover the World with TravelSite
        </h1>
      </div>

      <div className="about-content" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '50px' }}>
        <div className="about-card">
          <h3>Our Vision</h3>
          <p>To showcase the beauty of the world, creating unforgettable travel experiences for explorers everywhere
          </p>
        </div>
        <div className="about-card">
          <h3>Our Mission</h3>
          <p>To provide authentic travel guides, tips, and tours that make every journey effortless, enjoyable, and memorable.</p>
        </div>
        <div className="about-card">
          <h3>Our Values</h3>
          <p>Integrity, customer satisfaction, safety, and sustainable travel are the pillars of our services.</p>
        </div>
      </div>

      <div className="team-section" style={{ marginTop: '70px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '30px' }}>Meet Our Team</h2>
        <div className="team-grid">
          <div className="about-card">
            <h3>Ali Khan</h3>
            <p>Founder & CEO</p>
          </div>
          <div className="about-card">
            <h3>Ayesha Malik</h3>
            <p>Head of Operations</p>
          </div>
          <div className="about-card">
            <h3>Imran Shah</h3>
            <p>Travel Guide Expert</p>
          </div>
          <div className="about-card">
            <h3>Sadia Rafiq</h3>
            <p>Customer Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;






