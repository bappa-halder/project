import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import testimonial01 from "../assets/testimonial-01.jpg";
import testimonial02 from "../assets/testimonial-02.jpg"

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = ["Card One", "Card Two", "Card Three", "Card Four"];

const Testimonial = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      slidesPerView={1}
      spaceBetween={24}
      loop
      navigation
      pagination={{ clickable: true }}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      className="w-full"
    >
      {slides.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm p-6 sm:p-8 lg:p-10">
              
              <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-center">
                
                {/* Image */}
                <div className="flex-shrink-0">
                  <img
                    src={testimonial01}
                    alt="Client"
                    className="w-[170px] h-[200px] sm:w-[250px] sm:h-[350pz] md:w-[350px] md:h-[450px] rounded-lg object-cover"
                  />
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed mb-4 sm:mb-6">
                    “As a real estate investor, I’m always on the lookout for
                    reliable platforms that offer comprehensive market data.
                    Realtyr exceeded my expectations with its tools and insights.
                    I’ve successfully closed multiple deals through Realtyr.”
                  </p>

                  <p className="text-base sm:text-lg font-semibold">
                    Albert Flores
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    New York, US
                  </p>
                </div>

              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Testimonial;
