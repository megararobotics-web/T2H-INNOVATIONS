import React from 'react'
import './Footer.css'
import Youtube from '../assets/youtube.webp'
import Twitter from '../assets/twitter.webp'
import FaceBook from '../assets/facebook.webp'
import Linkedin from '../assets/linkedin.webp'
import Gmail from '../assets/gmail.webp'
export default function Footer(){
  return (
    <div>
<footer>
    <div className="footer-links">
        <a href="aboutus">ABOUT US</a>
        <a href="contactus">CONTACT US</a>
        <a href="https://www.amrita.edu/faculty/rajeshm/">RESEARCH WORK</a>
        <a href="customersupport">CUSTOMER SUPPORT</a>
    </div>

<div className="footer-social">
  <a href="https://www.youtube.com/@t2hinnovations" target="_blank" rel="noopener noreferrer">
    <img src={Youtube} alt="YouTube" loading="lazy" decoding="async" />
  </a>
  
  <a href="https://x.com/t2h.innovations" target="_blank" rel="noopener noreferrer">
    <img src={Twitter} alt="Twitter" loading="lazy" decoding="async" />
  </a>
  
  <a href="https://www.facebook.com/people/T2HInnovations/61559870617561/" target="_blank" rel="noopener noreferrer">
    <img src={FaceBook} alt="Facebook" loading="lazy" decoding="async" />
  </a>
  
  <a href="https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2F102733312%2Fadmin%2Ffeed%2Fposts%2F" target="_blank" rel="noopener noreferrer">
    <img src={Linkedin} alt="LinkedIn" loading="lazy" decoding="async" />
  </a>
  
  <a href="mailto:support@t2hinnovations.com">
    <img src={Gmail} alt="Mail" loading="lazy" decoding="async" />
  </a>
</div>

    <div className="footer-contact">
        <p><strong>T2H Innovations</strong></p>
        <p>Parayakkadavu Thurayil Alumkadavu,<br/>
        Karunagapally, Kollam,<br/>
        Kerala -690573, India</p>
        <p>📞 +91 8086673701</p>
        <p>© 2024 T2H Innovations</p>
    </div>
</footer>

    </div>
  )
}
