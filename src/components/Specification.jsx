import React, { useEffect, useRef, useState } from "react";
import NethravadDevice from "../assets/NethravaadMachine.webp";
import "./Specification.css";

export default function Specification() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentSection = sectionRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 } // 30% visible
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <div className="Spec" ref={sectionRef}>
      <div className="spec-container">
        <div className={`image-container ${isVisible ? "animate" : ""}`}>
          <img src={NethravadDevice} alt="Product" loading="lazy" decoding="async" />
        </div>
        <div className="text-container">
          <h2>Specifications</h2>
          
<ul>
  <li>Processor: Intel Core i7 / Raspberry Pi Optimized System</li>
  <li>RAM: 16 GB</li>
  <li>Storage: 256 GB SSD</li>
  <li>Power Supply: 230V AC – 19V DC Adapter</li>
  <li>Display: 13.1-inch Touchscreen Display</li>
  <li>Audio Output: Dual Magnetic Speakers</li>
  <li>Camera: High-Precision Eye Tracking Camera</li>
  <li>Language Support: English, Malayalam, Hindi, Tamil, and Telugu</li>
</ul>
          <div className="Button">
          <a href="/nethravaad" className="btn">More Details</a>
          <a href="/brochure" className="btn">Brochures</a>
          </div>
          
        </div>
      </div>
    </div>
  );
}
