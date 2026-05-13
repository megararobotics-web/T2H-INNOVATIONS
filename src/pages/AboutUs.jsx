import React from 'react';
import './AboutUs.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Brands from '../components/Brands';



export default function AboutPage() {
  return (
    <div> 
      <Header/>
    <div className="about-container">
      
      {/* Hero Section */}
      <section className="hero">
        <h1>Empowering Expression Through AI</h1>
        <p>
          T2H Innovations transforms eye movements into speech and text.  
          Our assistive devices restore independence for the speech-impaired.
        </p>
      </section>

      {/* Our Journey */}
      <section className="story">
        <h2>Our Journey</h2>
        <p>
          Founded on January 2, 2024 in Karunagappally, Kerala, T2H Innovations  
          began with a single vision: to give everyone a voice. By combining  
          advanced electronics with cutting-edge machine learning, we made  
          communication possible for those who cannot speak.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="block">
          <h3>Mission</h3>
          <p>
            To develop intuitive assistive technologies that bridge  
            communication gaps and enhance quality of life.
          </p>
        </div>
        <div className="block">
          <h3>Vision</h3>
          <p>
            A world where everyone—regardless of ability—can express  
            themselves freely using seamless, human-centered design.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="values">
        <h2>Our Core Values</h2>
        <ul>
          <li><strong>Accessibility:</strong> Design that works for every user.</li>
          <li><strong>Innovation:</strong> Pushing AI and hardware boundaries.</li>
          <li><strong>Empathy:</strong> Building solutions with genuine care.</li>
          <li><strong>Excellence:</strong> Quality and reliability in every device.</li>
        </ul>
      </section>

      {/* Achievements & Impact */}
      <section className="achievements">
        <h2>Achievements & Impact</h2>
        <div className="stats">
          <div className="stat">
            <span className="stat-number">India’s First</span>
            <span className="stat-label">
              AI Eye-Gesture Communication Device
            </span>
          </div>
          <div className="stat">
            <span className="stat-number">5</span>
            <span className="stat-label">Languages Supported</span>
          </div>
          <div className="stat">
            <span className="stat-number">₹1,65,000</span>
            <span className="stat-label">Approx. Unit Cost</span>
          </div>
          <div className="stat">
            <span className="stat-number">Production Phase</span>
            <span className="stat-label">Initiated July 2024</span>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Users Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>
              “T2H’s device gave my son a voice he lost years ago.  
              It’s intuitive, reliable, and life-changing.”
            </p>
            <span className="author">— A. Joseph, Kochi</span>
          </div>
          <div className="testimonial-card">
            <p>
              “The eye-gesture interface is seamless.  
              Now our father speaks to us again for the first time.”
            </p>
            <span className="author">— Dr. Meera Nair, Trivandrum</span>
          </div>
        </div>
      </section>



      {/* Call to Action */}
      <section className="cta">
        <a href="/contactus" className="cta-button">
          Explore Our Solutions
        </a>
      </section>
    </div>
    <Brands/>
    <Footer/>
    </div>
  );
}
