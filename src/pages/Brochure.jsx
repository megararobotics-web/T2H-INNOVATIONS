import React from "react";
import "./Brochure.css";
import brochureImg from "../assets/brochure.webp"; // your brochure image
import Header  from '../components/Header';
import Footer from '../components/Footer';
export default function Brochure() {
  return (
  <div>
    <Header/>
    <div className="brochure-container">
      <img
        src={brochureImg}
        alt="brochure"
        className="brochure-image"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
    </div>
    <Footer/>
  </div>

  );
}
