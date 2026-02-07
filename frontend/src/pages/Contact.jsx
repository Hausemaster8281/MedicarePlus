import React, { useState } from "react";
import { BASE_URL } from "../config";
import { toast } from "react-toastify";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaUniversity } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    toast.success("Message sent! (Demo Mode)");
    setFormData({ email: "", subject: "", message: "" });
  };

  const teamMembers = [
    {
      name: "Omkar Phadatare",
      role: "AI Engineer",
      github: "#",
      linkedin: "#"
    },
    {
      name: "Shaurayaje Yadhav",
      role: "Web Developer",
      github: "#",
      linkedin: "#"
    },
    {
      name: "Chatanya Reddy",
      role: "ML Engineer",
      github: "#",
      linkedin: "#"
    },
    {
      name: "Debjyoti Mitra",
      role: "UI/UX Designer",
      github: "#",
      linkedin: "#"
    },
    {
      name: "Team Member 5",
      role: "Backend Developer",
      github: "#",
      linkedin: "#"
    },
    {
      name: "Team Member 6",
      role: "Data Analyst",
      github: "#",
      linkedin: "#"
    }
  ];

  return (
    <section className="pt-32 pb-20 min-h-screen bg-gray-50/50">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="medical-badge mx-auto mb-4">
            VIT Bhopal University
          </div>
          <h2 className="heading mb-4">Get in <span className="text-gradient">Touch</span></h2>
          <p className="text-textColor">
            We are a team of 6 students from VIT Bhopal passionate about applying Artificial Intelligence to healthcare.
            Feel free to reach out for collaboration on our final year project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Contact Info & Team */}
          <div className="space-y-8">
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold font-outfit text-headingColor mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full medical-gradient flex items-center justify-center text-white text-xl">
                    <FaUniversity />
                  </div>
                  <div>
                    <h4 className="font-bold text-headingColor">VIT Bhopal University</h4>
                    <p className="text-sm text-textColor"></p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full medical-gradient flex items-center justify-center text-white text-xl">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="font-bold text-headingColor">Email Us</h4>
                    <p className="text-sm text-textColor">contact@liomonk.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Section (College Project Vibe) */}
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold font-outfit text-headingColor mb-6">The Development Team</h3>
              <div className="grid gap-4">
                {teamMembers.map((member, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-gray-100">
                    <div>
                      <h5 className="font-bold text-headingColor">{member.name}</h5>
                      <p className="text-xs text-primaryColor font-bold uppercase tracking-wider">{member.role}</p>
                    </div>
                    <div className="flex gap-3 text-textColor">
                      <a href={member.github} className="hover:text-primaryColor transition-colors"><FaGithub /></a>
                      <a href={member.linkedin} className="hover:text-primaryColor transition-colors"><FaLinkedin /></a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold font-outfit text-headingColor mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="label-text">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="label-text">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Project Inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="label-text">Message</label>
                <textarea
                  rows="5"
                  id="message"
                  name="message"
                  placeholder="Leave a comment..."
                  value={formData.message}
                  onChange={handleChange}
                  className="input-field resize-none py-3"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn w-full medical-gradient text-white hover:shadow-xl">
                Submit Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
