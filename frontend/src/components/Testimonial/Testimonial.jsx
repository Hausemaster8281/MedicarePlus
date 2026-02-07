import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import patientAvatar from "../../assets/images/patient-avatar.png";
import { HiStar } from "react-icons/hi";

const Testimonial = () => {
  return (
    <div className="mt-[30px] lg:mt-[55px] overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ 
          clickable: true,
          dynamicBullets: true,
          el: '.swiper-pagination-custom'
        }}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={800}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 25,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }}
        className="testimonial-swiper"
      >
        {[
          {
            name: "Sarah Johnson",
            rating: 5,
            content:
              "The AI diagnosis feature is incredible! It saved me so much time and gave me peace of mind before my appointment. The doctors are top-notch.",
          },
          {
            name: "Michael Chen",
            rating: 5,
            content:
              "I was skeptical about AI in healthcare, but this platform changed my mind. The personalized treatment plans are spot on. Highly recommended!",
          },
          {
            name: "Emily Rodriguez",
            rating: 4,
            content:
              "Great experience overall. The video consultation was smooth, and the doctor was very attentive. The app interface is also very user-friendly.",
          },
          {
            name: "David Kim",
            rating: 5,
            content:
              "Fast, efficient, and reliable. I got my prescription renewed in minutes. The 24/7 support is a lifesaver for busy professionals like me.",
          },
          {
            name: "Lisa Patel",
            rating: 4,
            content:
              "Very impressed with the level of care. The follow-up system ensures you're never left wondering what to do next. A true game-changer.",
          },
        ].map((testimonial, index) => (
          <SwiperSlide key={index} className="h-auto">
            <div className="medical-card h-full flex flex-col justify-between min-h-[200px] group hover:scale-105 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={patientAvatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-primaryColor/20" 
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-headingColor dark:text-white">
                      {testimonial.name}
                    </h4>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <HiStar 
                          key={i} 
                          className={`w-4 h-4 ${
                            i < testimonial.rating 
                              ? 'text-warningColor' 
                              : 'text-gray-300 dark:text-gray-600'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-textColor dark:text-gray-400 leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      {/* Custom Pagination */}
      <div className="swiper-pagination-custom flex justify-center mt-8"></div>
      
      <style jsx>{`
        .testimonial-swiper {
          padding-bottom: 50px;
        }
        
        .testimonial-swiper .swiper-slide {
          height: auto;
          display: flex;
        }
        
        .swiper-pagination-custom .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #00B4A6;
          opacity: 0.3;
          margin: 0 4px;
          transition: all 0.3s ease;
        }
        
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          opacity: 1;
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
};

export default Testimonial;
