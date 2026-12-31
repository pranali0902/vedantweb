 
import React, { useState } from "react";
 

interface TrustItem {
  number: string;
  icon: string;
  title: string;
  description: string;
  slides: {
    heading: string;
    description: string;
  }[];
}

const trustData: TrustItem[] = [
  {
    number: "01",
    icon: "♢",
    title: "Reputation for Excellence.",
    description:
      "18+ years of excellence delivering trusted accounting, ERP, and Cloud Solutions since 2010.",
    slides: [
      {
        heading: "5490+ Clients",
        description:
          "  Serving Business accross India and abroad since 2010",
      },
      {
        heading: "18+ Years",
        description:
          " Deep experience in tally ERP & IT automation",
      },
      {
        heading: "10 Countires",
        description:
          "cross border deployement synchronization & cloud expertise",
      },
    ],
  },
  {
    number: "02",
    icon: "▦",
    title: "Certified Multi-Suite Mastery.",
    description:
      "we deliver the right product across TallyPrime,Zoho,SAP Business One,HRMS,Udaan CRM & Cloud.",
    slides: [
      {
        heading: "350+ Adds-on",
        description:
          "Ready TDL Modules,invoice formate & vertical Solutions",
      },
      {
        heading: "35+ Engineers",
        description:
          " Trained sales,Custmization & Support Specialists",
      },
      {
        heading: "6+ Indian Hubs",
        description:
          " Mumbai, Thane,Nagapur,Amhadabad,Jaipur,Guwahati & Bengluru",
      },
    ],
  },
  {
    number: "03",
    icon: "↗",
    title: "Guided by Commitment.",
    description:
      "We prioritize business ethics over profit making- delivering cost-effective,hassle-free IT Solutions.",
    slides: [
      {
        heading: "7 Days/Week",
        description:
          "Responsive hotline & Ticket Support excluding Major Holidays",
      },
      {
        heading: " 7 Days Free Trial",
        description:
          "Try Cloud,Accounting & HRMS before you commit",
      },
      {
        heading: "Ethics First",
        description:
          "we prioritize business ethics and fair value over profit",
      },
    ],
  },
];

const TrustCard: React.FC<{ item: TrustItem }> = ({ item }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`trust-card ${isHovered ? "active-card" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Normal Card */}
      <div className="card-top">
        <span className="card-number">{item.number}</span>
        <span className="card-icon">{item.icon}</span>
      </div>

      {/* Card Content */}
      <div className="card-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>

      {/* Hover Content */}
      <div className="hover-content">
        <h3>{item.title}</h3>

        <div className="slide-info" key={activeSlide}>
          <h2>{item.slides[activeSlide].heading}</h2>
          <p>{item.slides[activeSlide].description}</p>
        </div>

        {/* Navigation Dots */}
        <div className="card-dots">
          {item.slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={activeSlide === index ? "active" : ""}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show information ${index + 1}`}
              aria-pressed={activeSlide === index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const TrustSection: React.FC = () => {
  return (
    <section className="trust-section">
      <div className="trust-container">
        <h2 className="trust-heading">
          Why Our Partners <span>Trust Us</span>
        </h2>

        <div className="trust-grid">
          {trustData.map((item) => (
            <TrustCard key={item.number} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
