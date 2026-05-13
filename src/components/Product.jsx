import React from 'react';
import './Hero.css';
import HeroVideo from '../assets/HeroVideo.mp4';
import HeroVideoPoster from '../assets/HeroVideo-poster.webp';

import Product1 from '../assets/NethravaadProduct1.webp'
import Product2 from '../assets/NethravaadProduct2.webp'
import Product3 from '../assets/NethravaadProduct3.webp'
import Product4 from '../assets/NethravaadProduct4.webp'
import Product5 from '../assets/NethravaadProduct5.webp'
import Specification from './Specification';
import VideoCarousel from './VideoCarousel';
import Content from './Content';
import UP_Arrow from '../assets/up-arrow.webp'
import Brands from './Brands';
import Footer from './Footer';
import './Brands.css'
import Header from './Header';
import './Product.css'
import './Hero.css'

export default function Products() {
  
  return (
  <div>
   <Header overlay />
    <div className="hero-section">
      {/* background image */}
    {/* background video */}
  <video
    src={HeroVideo}   // Path to your video file
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
    poster={HeroVideoPoster}
    className="hero-bg robotic-effect"
    type="video/mp4"  // Specify video format if needed
  />
      {/* semi-transparent overlay (optional) */}
      <div className="hero-overlay" />
      {/* centered title + subtitle */}
      <div className="product-hero-content">
        <div className="product-hero-copy">
          <h1>NETRAVAAD</h1>
          <p>Empowering vision. Navigate the world with a blink</p>
        </div>
      </div>
    </div> 
    <div className="promo-header"/> 
<div className="ContentBody">
  <h1>OUR PRODUCTS</h1>
  <span>Advanced robotic solutions designed for comfort and efficiency</span>
</div>

<div className="features-section">
  {/* Product 1 */}
  <div className="feature-row">
    <div className="feature-image">
      <img src={Product1} alt="USER-FRIENDLY AND PORTABLE" loading="lazy" decoding="async" />
    </div>
    <div className="feature-text">
      <h2>USER-FRIENDLY AND PORTABLE</h2>
      <p>
        Lightweight and adaptable to various positions for patient comfort. Can be used sitting, lying, or during travel.
      </p>
    </div>
  </div>

  {/* Product 2 */}
  <div className="feature-row reverse">
    <div className="feature-image">
      <img src={Product2} alt="TRAINING AND ACCESSIBILITY" loading="lazy" decoding="async" />
    </div>
    <div className="feature-text">
      <h2>TRAINING AND ACCESSIBILITY</h2>
      <p>
        Tailored training ensures patients can understand and operate the device efficiently.
      </p>
    </div>
  </div>

  {/* Product 3 */}
  <div className="feature-row">
    <div className="feature-image">
      <img src={Product3} alt="COMMUNICATION" loading="lazy" decoding="async" />
    </div>
    <div className="feature-text">
      <h2>COMMUNICATION</h2>
      <p>
        Tracks eye movements and converts them into meaningful text and speech via AI.
      </p>
    </div>
  </div>

  {/* Product 4 */}
  <div className="feature-row reverse">
    <div className="feature-image">
      <img src={Product4} alt="FUNCTIONALITY" loading="lazy" decoding="async" />
    </div>
    <div className="feature-text">
      <h2>FUNCTIONALITY</h2>
      <p>
        Introduces Netravaani, a language using eye signs to represent alphabets, numbers, and words.
      </p>
    </div>
  </div>

  {/* Product 5 */}
  <div className="feature-row">
    <div className="feature-image">
      <img src={Product5} alt="CAREGIVER RESOURCES" loading="lazy" decoding="async" />
    </div>
    <div className="feature-text">
      <h2>CAREGIVER RESOURCES</h2>
      <p>
        Provides support and resources for caregivers to help patients communicate effectively.
      </p>
    </div>
  </div>
</div>



<div className="promo-header"/> 
<Specification/>
<div className="promo-header"/> 
<div className="demo-section">
  <div className="DemoVideo"><h3>DEMO VIDEOS</h3></div>
  <VideoCarousel/>
  <div className="line-with-button">
    <div className="custom-line"></div>
    <button 
      className="scroll-top-btn" 
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <img src={UP_Arrow} alt="Up" loading="lazy" decoding="async" />
    </button>
  </div>
</div>
<Content/>
<Brands/>
<div className="promo-header"/>
<Footer/>
<div className="promo-header"/>

    </div>
  );
}
