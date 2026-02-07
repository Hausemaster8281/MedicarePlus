import React from "react";
import { Link } from "react-router-dom";
import { BsArrowRight, BsGear, BsShieldLock, BsLightning } from "react-icons/bs";
import { FaStethoscope, FaFlask, FaLaptopMedical } from "react-icons/fa";
import About from "../components/About/About";
import ServiceList from "../components/Services/ServiceList";
import FaqList from "../components/Faq/FaqList";
import { toast } from "react-toastify";

const Home = () => {
  const exploreServices = () => {
    toast.info("Discover our AI Diagnostic Suite");
  };

  const featureHighlights = [
    {
      icon: <BsLightning className="w-8 h-8" />,
      title: "Instant Results",
      description: "Real-time AI inference providing diagnostic insights in seconds."
    },
    {
      icon: <BsGear className="w-8 h-8" />,
      title: "99% Precision",
      description: "Models validated against world-class clinical datasets."
    },
    {
      icon: <BsShieldLock className="w-8 h-8" />,
      title: "Secure & Private",
      description: "HIPAA-aligned local processing ensuring patient data integrity."
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* ========== Hero Section ========== */}
      <section className="relative pt-40 pb-20 bg-white">
        {/* Abstract Background Design */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-medicalBlue/5 rounded-bl-[200px] z-0 hidden lg:block"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primaryColor/5 rounded-full blur-3xl z-0"></div>

        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Hero Left Content */}
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primaryColor/10 text-primaryColor font-bold text-xs uppercase tracking-widest mb-6">
                <FaFlask className="animate-bounce" />
              </div>

              <h1 className="text-5xl md:text-7xl font-extrabold font-outfit text-headingColor leading-[1.1] mb-6">
                Medicare<span className="text-gradient">Plus</span> <br />
                AI Diagnostics
              </h1>

              <p className="text-lg text-textColor leading-relaxed mb-4 max-w-xl font-medium">
                Created by students of <span className="text-primaryColor font-bold">VIT Bhopal University</span>.
              </p>
              <p className="text-lg text-textColor leading-relaxed mb-10 max-w-xl">
                Experience the power of advanced neural networks for rapid disease screening. A comprehensive AI health solution built for our capstone project.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/services" className="btn h-16 px-10 text-lg medical-gradient shadow-xl hover:shadow-primaryColor/30">
                  Explore AI Models
                  <BsArrowRight className="ml-2 text-xl" />
                </Link>
                <Link to="/contact" className="h-16 px-10 flex items-center justify-center font-bold text-headingColor border border-gray-200 rounded-full hover:bg-gray-50 transition-all">
                  Clinic Partnerships
                </Link>
              </div>

              {/* Quick Stats Banner */}
              <div className="grid grid-cols-3 gap-8 py-8 border-t border-gray-100">
                <div>
                  <h4 className="text-2xl font-black text-headingColor">07+</h4>
                  <p className="text-xs text-textColor uppercase tracking-wider font-bold opacity-60">AI Models</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-headingColor">100ms</h4>
                  <p className="text-xs text-textColor uppercase tracking-wider font-bold opacity-60">Avg. Response</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-headingColor">99%</h4>
                  <p className="text-xs text-textColor uppercase tracking-wider font-bold opacity-60">Accuracy</p>
                </div>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="lg:w-1/2 relative">
              <div className="glass-panel p-4 md:p-8 relative overflow-hidden group">
                <div className="absolute inset-0 medical-gradient opacity-[0.03] group-hover:opacity-[0.08] transition-opacity"></div>
                <div className="relative z-10 grid grid-cols-2 gap-6">
                  {/* Card 1 */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-blue-50 text-primaryColor flex items-center justify-center mb-4 text-2xl">
                      <FaFlask />
                    </div>
                    <span className="font-bold text-gray-800 text-lg">Lab Analysis</span>
                    <p className="text-xs text-gray-400 mt-1 font-medium tracking-wide">Automated Pathology</p>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-purple-50 text-irisBlueColor flex items-center justify-center mb-4 text-2xl">
                      <FaLaptopMedical />
                    </div>
                    <span className="font-bold text-gray-800 text-lg">Radiology AI</span>
                    <p className="text-xs text-gray-400 mt-1 font-medium tracking-wide">X-Ray & MRI Scan</p>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-green-50 text-emerald-500 flex items-center justify-center mb-4 text-2xl">
                      <FaStethoscope />
                    </div>
                    <span className="font-bold text-gray-800 text-lg">Risk Profiling</span>
                    <p className="text-xs text-gray-400 mt-1 font-medium tracking-wide">Predictive Analytics</p>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center mb-4 text-2xl">
                      <BsShieldLock />
                    </div>
                    <span className="font-bold text-gray-800 text-lg">Data Security</span>
                    <p className="text-xs text-gray-400 mt-1 font-medium tracking-wide">End-to-End Encrypted</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              {/* Floating Badge */}
              <div className="absolute -bottom-8 -left-8 glass-card p-4 lg:p-6 flex items-center gap-4 animate-fade-in shadow-2xl z-20">
                <div className="w-12 h-9 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-200">
                  <BsShieldLock className="text-xl" />
                </div>
                <div className="flex flex-col">
                  <p className="text-[11px] font-bold text-textColor uppercase tracking-wider mb-0.5">Local Processing</p>
                  <p className="text-base font-black text-headingColor leading-none">HIPAA ALIGNED</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== Features Section ========== */}
      <section className="bg-gray-50/50 py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featureHighlights.map((feat, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-2xl medical-gradient text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-headingColor mb-3 font-outfit">{feat.title}</h3>
                <p className="text-textColor leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== About & Mission ========== */}
      <About />

      {/* ========== AI Diagnostic Models Section ========== */}
      <section id="services" className="bg-white">
        <div className="container">
          <div className="max-w-xl mx-auto text-center mb-20">
            <h2 className="heading mb-4 text-gradient">AI Diagnostic Suite</h2>
            <p className="text-lg text-textColor">
              Select a specialized neural network to perform rapid screening for your health parameters.
            </p>
          </div>
          <ServiceList />
        </div>
      </section>

      {/* ========== FAQ Section ========== */}
      <section className="py-24 bg-gray-50/30">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-black font-outfit text-headingColor mb-6 leading-[1.2]">
                Frequently Asked <br />
                <span className="text-primaryColor font-normal">Diagnostic Q&A</span>
              </h2>
              <p className="text-textColor mb-8">
                Understand how our AI models work, data security protocols, and clinical accuracy metrics.
              </p>
              <Link to="/contact" className="font-bold text-primaryColor flex items-center gap-2 hover:translate-x-2 transition-transform">
                Contact Clinical Support <BsArrowRight />
              </Link>
            </div>
            <div className="lg:w-2/3">
              <FaqList />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
