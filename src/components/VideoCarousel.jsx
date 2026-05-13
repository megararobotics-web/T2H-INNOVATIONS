import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./VideoCarousel.css";

export default function VideoCarousel() {
  
  const videos = [
    {
      src: "https://res.cloudinary.com/drafn6nrj/video/upload/v1778648437/vidssave.com_Netravaad_Version_2.0_1080P_wrrn8x.mp4"
    },
    {
      src: "https://res.cloudinary.com/drafn6nrj/video/upload/v1778648473/vidssave.com_Netravaad__AI-powered_device_that_uses_eye_gestures_to_enable_speech-impaired_individuals_to_speak_360P_x9vpyn.mp4"
    },
  ];

  const containerRef = useRef(null);
  const videoRefs = useRef([]);
 



  return (
    
   <div className="video-carousel" ref={containerRef}>
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      spaceBetween={20}
      slidesPerView={1}
      loop={videos.length > 1}
    >
      {videos.map((v, i) => (
        <SwiperSlide key={i}>
          <div className="video-wrap">
            <video
              ref={(el) => (videoRefs.current[i] = el)}
              src={v.src}
              className="carousel-video"
              preload="metadata"
              controls
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
  );
}
