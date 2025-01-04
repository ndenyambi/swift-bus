import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css"; // Ensure you import Swiper styles

const Carousel = ({ children }: { children: React.ReactNode }) => (
  <Swiper
    slidesPerView={1} // Display one card at a time
    spaceBetween={30} // Add some space between slides
    pagination={{
      clickable: true,
      dynamicBullets: true, // Makes pagination more user-friendly
    }}
    modules={[Pagination, Navigation, Autoplay]}
    loop={true} // Allows infinite scrolling
    autoplay={{
      delay: 5000, // Adjusts delay between transitions
      disableOnInteraction: false, // Autoplay doesn't stop on user interaction
    }}
  >
    {children}

    {/* Adjust pagination styling */}
    <style>{`
      .swiper-pagination {
        position: relative;
        bottom: -12px !important;
        margin-bottom: 20px;
      }
      .swiper-pagination-bullet {
        width: 10px;
        height: 10px;
        background: #ccc;
        opacity: 1;
      }
      .swiper-pagination-bullet-active {
        background-color: #245284; /* Active bullet color */
        transform: scale(1.2); /* Makes the active bullet larger */
      }
    `}</style>
  </Swiper>
);

export default Carousel;
