import React from 'react'
import './Brands.css'
import Brand1 from '../assets/Brand1.webp'
import Brand2 from '../assets/Brand2.webp'
import Brand3 from '../assets/Brand3.webp'
export default function Brands() {
  return (
    <div>
      <div className="brand-section">
 
  <div className="brand-logos">
    <img src={Brand1} alt="Brand 1" loading="lazy" decoding="async" />
    <img src={Brand2} alt="Brand 2" loading="lazy" decoding="async" />
    <img src={Brand3} alt="Brand 3" loading="lazy" decoding="async" />
  </div>

  <div className="brand-buttons">
    <a href='certification'>
       <button>Certifications</button>
    </a>
   <a href='https://mediabrief.com/amrita-vishwa-vidyapeetham-to-launch-netravaad/'>
<button>Press Release</button>
   </a>
    
  <a href='https://www.amrita.edu/faculty/rajeshm/'>
  <button>Research Works</button>
    </a>
  <a href='contactus'>
<button>Request a Demo</button>
  </a>
    

  </div>
</div>
    </div>
  )
}
