import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";

import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiGithub,
  SiDjango,
  SiPython,
  SiMysql,
  SiPostgresql,
} from "react-icons/si";
import { BsStarFill, BsStar } from "react-icons/bs";

function SkillStars({ level }) {
  return (
    <div className="d-flex justify-content-center gap-1 mt-2">
      {[1, 2, 3, 4, 5].map((i) =>
        i <= level ? (
          <BsStarFill key={i} color="#FFD700" />
        ) : (
          <BsStar key={i} color="#555" />
        )
      )}
    </div>
  );
}

// Animation variants
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Skills() {
  const categories = [
    {
      name: "Frontend Development",
      skills: [
        { name: "React.js", icon: <SiReact />, color: "#61DBFB", level: 4 },
        {
          name: "JavaScript",
          icon: <SiJavascript />,
          color: "#F7DF1E",
          level: 4,
        },
        { name: "HTML5", icon: <SiHtml5 />, color: "#E34F26", level: 5 },
        { name: "CSS3", icon: <SiCss3 />, color: "#1572B6", level: 5 },
        {
          name: "Bootstrap",
          icon: <SiBootstrap />,
          color: "#7952B3",
          level: 4,
        },
      ],
    },
    {
      name: "Backend Development",
      skills: [
        { name: "Python", icon: <SiPython />, color: "#3776AB", level: 4 },
        { name: "Django", icon: <SiDjango />, color: "#0b4f35ff", level: 4 },
      ],
    },
    {
      name: "Databases & Storage",
      skills: [
        { name: "MySQL", icon: <SiMysql />, color: "#00758F", level: 4 },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql />,
          color: "#336791",
          level: 4,
        },
      ],
    },
    {
      name: "Version Control & Tools",
      skills: [
        {
          name: "Git/GitHub",
          icon: <SiGithub />,
          color: "#000000ff",
          level: 5,
        },
      ],
    },
  ];

  return (
    <div className="bg-dark pt-5" id="skills">
      <div className="container py-5 text-light">
        <h2 className="text-center text-info fw-bold mb-5">Expertise</h2>

        {categories.map((category, idx) => (
          <div key={idx} className="mb-5">
            <h3 className="text-warning mb-4">{category.name}</h3>
            <motion.div
              className="row g-4 justify-content-start"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {category.skills.map((skill, index) => (
                <motion.div
                  className="col-6 col-md-3"
                  key={index}
                  variants={cardVariants}
                >
                  <div className="card bg-dark border-info text-center h-100 shadow">
                    <div className="card-body d-flex flex-column justify-content-center align-items-center">
                      <div
                        className="mb-3"
                        style={{ fontSize: "2.5rem", color: skill.color }}
                        title={skill.name}
                      >
                        {skill.icon}
                      </div>
                      <h5 className="card-title" style={{ color: skill.color }}>
                        {skill.name}
                      </h5>
                      <SkillStars level={skill.level} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
