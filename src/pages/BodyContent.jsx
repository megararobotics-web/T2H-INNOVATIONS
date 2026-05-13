import React from 'react'
import aboutImg1 from '../assets/aboutus1.webp'
import aboutImg2 from '../assets/aboutus2.webp'
import aboutImg3 from '../assets/aboutus3.webp'
import aboutImg4 from '../assets/aboutus4.webp'
import aboutImg5 from '../assets/aboutus5.webp'
import aboutImg6 from '../assets/aboutus6.webp'
import aboutImg7 from '../assets/aboutus7.webp'

import './BodyContent.css'

export default function BodyContent  ()  {
     const features = [
        {
          img: aboutImg1, 
          title: "INNOVATIVE PRODUCT DEVELOPMENT",
          text: "Service offerings ABOUT US Design and develop cutting-edge biomedical devices, rehabilitation devices, and assistive devices.",
          reverse: false,
        },
        {
          img: aboutImg2, 
          title: "Innovative Product Development",
          text: "Design and develop cutting-edge biomedical devices, rehabilitation devices, and assistive devices.",
          reverse: true,
        },
         {
          img: aboutImg3, 
          title: "Electronics Expertise",
          text: "Specialize in the development of electronic circuits for various applications.",
          reverse: false,
        },
        {
          img: aboutImg4, 
          title: "mobile app and gui development",
          text: "Design user-friendly mobile applications and graphical user interface (GUI) specifically tailored for biomedical devices.",
          reverse: true,
        },
            {
          img: aboutImg5, 
          title: "Service offerings",
          text: "Provide professional services including PCB design, technical classes, internships, workshops and training programs in advanced technology.",
          reverse: false,
        },
          {
          img: aboutImg6, 
          title: "predictive software solutions",
          text: "Develop software solutions for prediction and classification in the medical domain.",
          reverse: true,
        },
         {
          img: aboutImg7, 
          title: "ai based solutions for medical applications",
          text: "AI-based solutions from diagnostics and treatment to research and drug discovery.",
          reverse: false,
        },
    
      ];
      return (
        <div>
 
            <div className='ContentBody'>
             <h1>company objectives</h1>
             
             </div>
    
             <div className="features-section">
          {features.map((f, index) => (
            <div
              key={index}
              className={`feature-row ${f.reverse ? "reverse" : ""}`}
            >
              <div className="feature-image">
                <img src={f.img} alt={f.title} loading="lazy" decoding="async" />
              </div>
              <div className="feature-text">
                <h2>{f.title}</h2>
                <p>{f.text}</p>
              </div>
            </div>
          ))}
        </div>
        
        </div>
      )
}
