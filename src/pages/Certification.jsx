import React from "react";
import "./Certification.css";
import certImg from "../assets/Certificate.webp"; 
import certImg2 from "../assets/Certificate2.webp";
import Header  from '../components/Header';
import Footer from "../components/Footer";
export default function Certification() {
  const data=[
    {
      img : certImg,
      text:'This is to certify that HuT Labs participated in the International Conclave on AI and Robotics for Enabling Healthcare Singularity, held in Thiruvananthapuram on April 21, 2024. At this event, T2HInnovations, led by our esteemed Director, Dr. Rajesh Kannan Megalingam, took center stage with an impressive display of innovation. We captivated the audience with groundbreaking advancements, including state-of-the-art biomedical devices and our revolutionary Netravaad technology, all aimed at transforming healthcare. Dr. Megalingam’s visionary presentation emphasized the critical role of AI and robotics in shaping the future of patient care. The highlight of the event was our live demonstration, where attendees witnessed the real-world impact of our robotic devices, showcasing precision surgeries and seamless patient monitoring. This experience left a lasting impression on all who were present.',
    },
    {
     img : certImg2,
     text:'This is to certify that HuT Labs has participated in nasscom’s # NASTech2023 -‘Future Through Tech Lens’! held at Thiruvananthapuram on November 23,2023. NASTech 2023 aims to understand the role of technology as a critical driver for innovation and progress, provide insights into lastest technological trends, breakthroughts and identify their potential impact on various industries and bussinesses. The event brought together tech enthusiasts, industry experts, researchers, policymakers, and throught leaders to share knowledge, exchange ideas, and collaborates on shaping a positive future empowered by technology.'
    }
  ];
  return (
<div>
  <Header/>
 <div className="Certifcate_Container">
{data.map((data,index)=>(<div key={index} className="Certificate_merge">
  <div className="Certificate_Img">
<img className="certImg" src={data.img} alt="T2H Innovations certification" loading="lazy" decoding="async" />
</div>
<div className="Certificate_Content">
  <p>{data.text} </p>
</div> </div>))

}
 </div>
 <Footer/>
</div>
  );
}
