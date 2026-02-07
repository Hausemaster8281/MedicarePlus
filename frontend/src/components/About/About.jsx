import React from "react";
import { Link } from "react-router-dom";
import { FaAward, FaUsers, FaHospital, FaHeartbeat } from "react-icons/fa";
import { MdHealthAndSafety, MdScience } from "react-icons/md";
import { BsShieldCheck } from "react-icons/bs";

const About = () => {
  const achievements = [
    {
      icon: <FaAward className="w-8 h-8" />,
      title: "Award Winning",
      description: "Recognized as the Best Healthcare Provider 2023"
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: "Expert Team",
      description: "200+ Board-certified specialists and healthcare professionals"
    },
    {
      icon: <MdScience className="w-8 h-8" />,
      title: "Advanced Technology",
      description: "State-of-the-art medical equipment and AI-powered diagnostics"
    },
    {
      icon: <BsShieldCheck className="w-8 h-8" />,
      title: "Quality Assurance",
      description: "JCI accredited with 99.5% patient satisfaction rate"
    }
  ];

  return (
    <section className="py-[80px] bg-white dark:bg-darkBg">
      <div className="container">
        <div className="flex justify-between gap-[50px] lg:gap-[130px] xl:gap-0 flex-col lg:flex-row items-center">
          {/* ========== About Image ========== */}
          <div className="relative w-full lg:w-1/2 xl:w-[600px] order-2 lg:order-1">
            <div className="medical-card h-[500px] bg-medicalBlue dark:bg-darkCard flex items-center justify-center relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-20 h-20 border-2 border-primaryColor rounded-full"></div>
                <div className="absolute bottom-10 right-10 w-16 h-16 bg-primaryColor/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-secondaryColor/20 rounded-full"></div>
              </div>
              
              <div className="text-center z-10">
                <div className="w-32 h-32 bg-medical-gradient rounded-full flex items-center justify-center mx-auto mb-8 shadow-medicalShadow">
                  <MdHealthAndSafety className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-headingColor dark:text-white mb-4">
                  Excellence in Healthcare
                </h3>
                <p className="text-textColor dark:text-gray-400 max-w-sm">
                  Delivering world-class medical care with compassion, innovation, and expertise
                </p>
              </div>
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-darkCard rounded-2xl shadow-medicalShadow p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-successColor rounded-full flex items-center justify-center">
                  <FaHeartbeat className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-headingColor dark:text-white">15+</h4>
                  <p className="text-sm text-textColor dark:text-gray-400">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* ========== About Content ========== */}
          <div className="w-full lg:w-1/2 xl:w-[600px] order-1 lg:order-2">
            <div className="medical-badge mb-6">
              <FaHospital className="w-4 h-4 mr-2" />
              About MediCarePlus
            </div>
            
            <h2 className="heading mb-6">
              Leading Healthcare Innovation for 
              <span className="gradient-text"> Better Tomorrow</span>
            </h2>
            
            <p className="text__para mb-6">
              At MediCarePlus, we're revolutionizing healthcare delivery through cutting-edge 
              technology, compassionate care, and unwavering commitment to patient well-being. 
              Our comprehensive approach combines advanced medical expertise with personalized 
              treatment plans to ensure optimal health outcomes.
            </p>
            
            <p className="text__para mb-8">
              With over 15 years of excellence in healthcare, we've built a reputation for 
              providing world-class medical services. Our team of 200+ specialists works 
              tirelessly to deliver innovative solutions for complex medical challenges, 
              ensuring every patient receives the highest standard of care.
            </p>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-medicalBlue/50 dark:bg-darkCard/50 rounded-xl">
                  <div className="text-primaryColor mt-1">
                    {achievement.icon}
                  </div>
                  <div>
                    <h4 className="font-[600] text-headingColor dark:text-white text-sm mb-1">
                      {achievement.title}
                    </h4>
                    <p className="text-xs text-textColor dark:text-gray-400">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services">
                <button className="bg-medical-gradient py-3 px-6 text-white font-[600] rounded-full hover:shadow-medicalShadow hover:scale-105 transition-all duration-300">
                  Explore Services
                </button>
              </Link>
              
              <Link to="/doctors">
                <button className="bg-white dark:bg-darkCard border-2 border-primaryColor text-primaryColor py-3 px-6 font-[600] rounded-full hover:bg-primaryColor hover:text-white transition-all duration-300">
                  Meet Our Doctors
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
