import React from 'react';
import deviceImg from '../assets/AboutNethravaad.webp';
import './Nethravaad.css';
import Header from '../components/Header';
import Display from '../assets/Display.webp'
import Webcam from '../assets/WebCam.webp'
import Footer from '../components/Footer';

export default function Nethravaad() {
  const cards = [
    {
      img: deviceImg,
      title: 'NETRAVAAD Device',
      text: 'The NETRAVAAD device is equipped with an MCB switch to control power and ensure safety during overloads or short circuits.'
    },
    {
      img: Webcam,
      title: 'WEBCAM',
      text: 'The HP 320 FHD Webcam in the NETRAVAAD device is used for capturing high-quality video with a Full HD (1080p) resolution. This webcam is designed to provide clear, sharp, and detailed visuals, which are essential for user detection. '
    },
  ];

  return (
 <div>
         <Header />
    <div className='Nethravaad_Body'>
      <div className="Nethravaad_cards-container">
        {cards.map((card, index) => (
          <div key={index} className="device-card horizontal">
            <div className="device-image">
              <img src={card.img} alt={card.title} loading="lazy" decoding="async" />
            </div>
            <div className="device-text">
              <h2>{card.title}</h2>
              <p>{card.text}</p>
            </div>
          </div>
        ))}

  <div className='device-card horizontal'>
        <div className="device-image">
              <img src={Display} alt="Display screen ports" loading="lazy" decoding="async" />
      </div>
      <div className="device-text">
              <h2>DISPLAY SCREEN</h2>
              <ul>
  <li><strong>Audio:</strong> This port is typically used for connecting external speakers or headphones to output sound from the device.</li>
  <li><strong>VGA (Video Graphics Array):</strong> This port allows for connecting the display to older devices that support VGA, providing a video output for screen sharing or extending the display.</li>
  <li><strong>Power:</strong> This port is used to supply power to the display, ensuring it operates properly.</li>
  <li><strong>Touch:</strong> The touch port connects to the device’s touch functionality, allowing users to interact directly with the display via touch gestures.</li>
  <li><strong>HDMI (High-Definition Multimedia Interface):</strong> This port is used for connecting the display to a compatible device, offering high-quality digital video and audio transmission.</li>
</ul>

     </div>
     </div>    
      </div>
    </div>
    <Footer/>
    </div>
  );
}
