import React from "react";

function ProjectCard({ title, desc, image, link }) {
  return (
    <div className="card bg-dark text-light h-100 shadow border border-info">
      <img src={image} className="card-img-top" alt={title} />
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{desc}</p>
        </div>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-info mt-3"
          >
            View Project
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;




