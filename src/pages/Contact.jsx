import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 }, // delay between children
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setSubmitted(true);
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setSubmitted(false), 4000);
        },
        (error) => {
          alert("Failed to send message. Please try again.", error.text);
        }
      );
  };

  return (
    <motion.section
      id="contact"
      className="bg-dark py-5"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container text-light">
        <motion.h2
          className="text-center text-info fw-bold mb-5"
          variants={childVariants}
        >
          Contact
        </motion.h2>

        <div className="row justify-content-center g-4">
          {/* Left Column */}
          <motion.div className="col-md-4" variants={childVariants}>
            <h4 className="text-warning mb-4">Get in Touch</h4>
            <p>
              <FaEnvelope /> Email:{" "}
              <a
                href="mailto:unishunish143@gmail.com"
                className="text-light"
                style={{ textDecoration: "none" }}
              >
                unishunish143@gmail.com
              </a>
            </p>
            <p>
              <FaPhone /> Phone:{" "}
              <a
                href="tel:+8608911084"
                className="text-light"
                style={{ textDecoration: "none" }}
              >
                +918608911084
              </a>
            </p>
            <p className="mt-3 mb-1">Follow me:</p>
            <div className="d-flex gap-3">
              <a
                href="https://github.com/unish1122"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FaGithub size={20} color="#181717" />
              </a>
              <a
                href="https://linkedin.com/in/unish-b-75660629b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FaLinkedin size={20} color="#0A66C2" />
              </a>
              <a
                href="https://instagram.com/unizzhhh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FaInstagram size={20} color="#E1306C" />
              </a>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div className="col-md-6" variants={childVariants}>
            {submitted && (
              <div className="alert alert-success text-center rounded">
                Message sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control rounded"
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control rounded"
                  placeholder="Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control rounded"
                  placeholder="Your Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-info w-100 fw-bold rounded-pill"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      <motion.p
        className="mt-5 mb-0 text-center text-light"
        variants={childVariants}
      >
        &copy; {new Date().getFullYear()} Unish. All rights reserved.
      </motion.p>
    </motion.section>
  );
}

export default Contact;
