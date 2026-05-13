import React from 'react';
import './Teams.css';

import imgRajesh from '../assets/img2.webp';
import imgRamesh from '../assets/img1.webp';
import imgSakthi from '../assets/img3.webp';
import imgShree from '../assets/img4.webp';
import Footer from '../components/Footer';
import Header from '../components/Header';

export default function Teams() {
  const members = [
    { name: 'Dr. Rajesh Kannan', role: 'Founder & Director', image: imgRajesh },
    { name: 'Dr. Ramesh B', role: 'Founder & Director', image: imgRamesh },
    { name: 'Sakthiprasad K M', role: 'CEO', image: imgSakthi },
    { name: 'Shree Rajesh Raagul', role: 'Chief Design & development', image: imgShree }
  ];

  return (
    <div>
        <Header/>
    <div className="teams-page">
      {/* Hero Banner */}
      <section className="teams-hero">
        <h1>Meet the Team Behind T2H Innovations</h1>
        <p>
          Our passionate experts—from AI researchers to hardware engineers—work
          together to give a voice to the speech-impaired. Innovation, empathy,
          and excellence drive everything we do.
        </p>
      </section>

      {/* Mission & Culture */}
      <section className="teams-mission">
        <h2>Our Mission & Culture</h2>
        <p>
          At T2H Innovations, we believe that technology must serve humanity.
          We cultivate a culture of:
        </p>
        <ul>
          <li><strong>Empathy:</strong> Designing with the user’s real needs in mind</li>
          <li><strong>Collaboration:</strong> Cross-disciplinary teamwork to solve complex problems</li>
          <li><strong>Continuous Learning:</strong> Staying at the cutting edge of AI and electronics</li>
          <li><strong>Quality:</strong> Rigorous testing and iteration for reliable outcomes</li>
        </ul>
      </section>

      {/* How We Work */}
      <section className="teams-process">
        <h2>How We Bring Ideas to Life</h2>
        <ol>
          <li><strong>Define:</strong> Understand user challenges through research</li>
          <li><strong>Prototype:</strong> Build quick hardware & software demos</li>
          <li><strong>Test:</strong> Run clinical and usability trials</li>
          <li><strong>Refine:</strong> Iterate based on feedback and data</li>
          <li><strong>Deploy:</strong> Manufacture and support devices in the field</li>
        </ol>
      </section>

      {/* Team Grid */}
      <section className="teams-grid-section">
        <h2>Our Core Team</h2>
        <div className="teams-grid">
          {members.map(member => (
            <div className="team-card" key={member.name}>
              <div className="img-wrap">
                <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
              </div>
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="teams-cta">
        <h2>Ready to Make an Impact?</h2>
        <p>
          We’re always looking for creative engineers, researchers, and designers
          who share our passion for accessible technology.
        </p>
        <a href="https://www.amrita.edu/center/humanitarian-technology-hut-labs/" className="cta-button">
          View Open Positions
        </a>
      </section>
    </div>
    <Footer/>
    </div>
  );
}
