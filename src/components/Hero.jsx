import React from 'react';
import './Hero.css';

import HeroVideo1 from '../assets/hero3.mp4';
import HeroPoster from '../assets/hero3-poster.webp';

import Brands from './Brands';
import Footer from './Footer';
import './Brands.css'

import BodyContent from '../pages/BodyContent';


export default function Hero() {
  
  return (
  <div>
    <div className="hero-section">
      <video
        src={HeroVideo1}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={HeroPoster}
        className="hero-bg robotic-effect"
        type="video/mp4"
      />
      <div className="hero-overlay" />

      <div className="hero1-content">
        <div className="hero-copy-shell">
          <h1>T2H Innovations</h1>
          <p>Transforming ideas into intelligent solutions.</p>
          <div className="brand-buttons">
            <button 
              className="HeroProduct"
              onClick={() => window.location.href = 'products'}
            >
              OUR PRODUCTS
              <span className="HeroProduct-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </div> 
    <div className="promo-header"/> {/*Glow Line /}
    
{/*******************************************************************************************************************************    
Carausel
{/******************************************************************************************************************************* */}


{/**************************************************************************************************************************** */}
{/* Product Section - Below the Hero Section */}
<div>
  <BodyContent/>
<Brands/>
<div className="promo-header"/>
<Footer/>
<div className="promo-header"/>
</div>
    </div>
  );
}
