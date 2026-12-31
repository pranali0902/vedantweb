"use client";
import React from "react";
 

const projects = [
  {
    title: "Tally to WhatsApp",
    category: "Tally Integration",
    image: "/whatsapp.jpg",
  },
  {
    title: "Advanced Document Management",
    category: "Document Management",
    image: "/document.png",
  },
  {
    title: "Backup Module",
    category: "Data Backup",
    image: "/backup.jpeg",
  },
  {
    title: "Broker & Commission Module",
    category: "ERP Development",
    image: "/broker.jpg",
  },
  {
    title: "Stamp & Signature",
    category: "Stamp",
    image: "/sign.jpg",
  },
  {
    title: "QR Code",
    category: "QR",
    image: "/QR.jpeg",
  },
];

const ProofInAction: React.FC = () => {
  return (
    <section className="proof-section">
       
      {/* Recent Projects */}
      <div className="recent-projects">
        <div className="projects-heading">
          <p>WORK OF EXCELLENCE</p>
          <h2>RECENT PROJECTS</h2>
          <div className="heading-line"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-overlay">
                <div>
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                </div>

                <button aria-label={`View ${project.title}`}>
  +
</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofInAction;
