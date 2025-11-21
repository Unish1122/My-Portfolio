import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import "../App.css"

// Container variant for staggered children
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3, // delay between each child animation
    },
  },
};

// Child variant for fade-in up animation
const childVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Home() {
  return (
    <motion.div
      className="d-flex flex-column justify-content-center align-items-center text-center text-light vh-100 bg-dark"
      id="home"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h1 className="display-4 fw-bold mb-2" variants={childVariants}>
        Hi, I'm <span className="text-info"><i>Unish</i></span>
      </motion.h1>

      <motion.h4 className="mb-4" variants={childVariants}>
        Web Developer
      </motion.h4>

      <motion.p className="lead w-75 mx-auto" variants={childVariants}>
        I build modern, responsive web applications using React and Bootstrap.
        Passionate about coding, learning new technologies, and creating
        beautiful user experiences.
      </motion.p>

      <div className="mt-4">
        <motion.a
          href="#projects"
          className="btn btn-info me-3"
          variants={childVariants}
        >
          View Projects
        </motion.a>
        <motion.a
          href="#contact"
          className="btn btn-outline-light"
          variants={childVariants}
        >
          Contact Me
        </motion.a>
      </div>
    </motion.div>
  );
}

export default Home;
