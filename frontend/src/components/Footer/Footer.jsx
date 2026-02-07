import React from "react";
import { Link } from "react-router-dom";
import { FaHeartbeat, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { RiLinkedinFill, RiGithubFill, RiTwitterXFill } from "react-icons/ri";

const Footer = () => {
  const year = new Date().getFullYear();

  const socialLinks = [
    { path: "#", icon: <RiLinkedinFill /> },
    { path: "#", icon: <RiGithubFill /> },
    { path: "#", icon: <RiTwitterXFill /> },
  ];

  const quickLinks = [
    { path: "/home", display: "Home" },
    { path: "/services", display: "Services" },
    { path: "/doctors", display: "Doctors" },
    { path: "/contact", display: "Contact" },
  ];

  const aiResources = [
    { path: "/disease/diabetes", display: "Diabetes AI" },
    { path: "/disease/heart", display: "Cardiac AI" },
    { path: "/disease/kidney", display: "Kidney AI" },
    { path: "/disease/breast_cancer", display: "Cancer AI" },
  ];

  return (
    <footer className="pt-20 pb-10 bg-white border-t border-gray-100 mt-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 medical-gradient rounded-xl flex items-center justify-center shadow-lg">
                <FaHeartbeat className="text-white text-xl" />
              </div>
              <span className="text-xl font-bold font-outfit text-headingColor">Medicare<span className="text-primaryColor">Plus</span></span>
            </Link>
            <p className="text-textColor leading-7 mb-8">
              Pioneering the future of healthcare with accessible AI-powered diagnostics. Our mission is to provide accurate health insights for everyone, everywhere.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-textColor hover:text-primaryColor hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  {link.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-10">
            <h3 className="text-lg font-bold text-headingColor mb-6 font-outfit uppercase tracking-wider text-sm">Navigation</h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="text-textColor hover:text-primaryColor transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primaryColor scale-0 group-hover:scale-100 transition-transform"></span>
                    {link.display}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Services */}
          <div>
            <h3 className="text-lg font-bold text-headingColor mb-6 font-outfit uppercase tracking-wider text-sm">AI Models</h3>
            <ul className="space-y-4">
              {aiResources.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="text-textColor hover:text-primaryColor transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-medicalBlue scale-0 group-hover:scale-100 transition-transform"></span>
                    {link.display}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-headingColor mb-6 font-outfit uppercase tracking-wider text-sm">Help Center</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-primaryColor mt-1" />
                <span className="text-textColor">+91 8237536226</span>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primaryColor mt-1" />
                <span className="text-textColor">contact@liomonk.com</span>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primaryColor mt-1" />
                <span className="text-textColor">VIT Bhopal University</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-textColor opacity-70">
            © {year} MedicarePlus. Proudly built for clinical excellence.
          </p>
          <div className="flex items-center gap-8">
            <Link to="#" className="text-sm text-textColor hover:text-primaryColor opacity-70">Privacy Policy</Link>
            <Link to="#" className="text-sm text-textColor hover:text-primaryColor opacity-70">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
