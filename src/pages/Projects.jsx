import React from "react";
import ProjectCard from "../components/ProjectCard";
import { motion } from "framer-motion";

// Container for staggered children
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 }, // each card animates one after another
  },
};

// Card animation (fade in + slide up)
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "React + Bootstrap",
      image: "/images/portfolioscreenshot.png",
      link: "#",
    },
    {
      title: "Turf Booking App",
      desc: "Full-stack App",
      image: "/images/Screenshot 2025-11-21 171432.png",
      link: "#",
    },
    {
      title: "Asus Landing Page",
      desc: "Modern UI",
      image: "/images/Asuslandingpage.png",
      link: "https://mini-project-git-main-unish1122s-projects.vercel.app",
    },
  ];

  return (
    <motion.div
      className="bg-dark py-5"
      id="projects"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container py-5 text-light h-auto">
        <h2 className="text-center text-info fw-bold mb-5">Projects</h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <motion.div
              className="col-12 col-md-6 col-lg-4"
              key={index}
              variants={cardVariants}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;
