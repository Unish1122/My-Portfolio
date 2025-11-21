import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";

function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3, // delay between each child animation
      },
    },
  };
  const childVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  return (
    <motion.div
      className="bg-dark p-5"
      id="about"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container py-5 text-light">
        <div className="text-center mb-4">
          <motion.h2
            className="text-info fw-bold mb-3"
            variants={childVariants}
          >
            About Me
          </motion.h2>
          <motion.p className="mb-4" variants={childVariants}>
            Hi! I'm Unish, a full-stack developer passionate about building
            modern web applications using{" "}
            <strong className="text-info">React</strong>,{" "}
            <strong className="text-info">Python</strong>, and{" "}
            <strong className="text-info">Django</strong>.
          </motion.p>

          {/* Resume Download */}
          <motion.a
            href="/images/UnishB_Resume.pdf"
            download
            className="btn btn-info me-2 mb-2"
            variants={childVariants}
          >
            Download Resume
          </motion.a>

          {/* Let's Connect Button */}
          <motion.a
            href="#contact"
            className="btn btn-warning mb-2"
            variants={childVariants}
          >
            Let's Connect
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
