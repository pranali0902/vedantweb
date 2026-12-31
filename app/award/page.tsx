 
"use client";

import React, { useEffect, useState } from "react";
import "./award.css";

interface AwardImage {
  id: number;
  image: string;
  title: string;
}

const awardImages: AwardImage[] = [
  { id: 1, image: "/aw1.jpg", title: "Award 1" },
  { id: 2, image: "/aw2.jpg", title: "Award 2" },
  { id: 3, image: "/aw3.jpg", title: "Award 3" },
  { id: 4, image: "/aw4.jpg", title: "Award 4" },
  { id: 5, image: "/aw5.jpg", title: "Award 5" },
  { id: 6, image: "/aw6.png", title: "Award 6" },
  { id: 7, image: "/aw7.jpeg", title: "Award 7" },
];

export default function Awards() {
  const [selectedImage, setSelectedImage] =
    useState<AwardImage | null>(null);

  const [loading, setLoading] = useState(true);

  // PAGE OPENING LOADER
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="awards-page">

      {/* PAGE TRANSITION LOADER */}
      {loading && (
        <div className="about-transition">
          <div className="about-box about-box-blue"></div>
          <div className="about-box about-box-cyan"></div>
          <div className="about-box about-box-pink"></div>
        </div>
      )}

      {!loading && (
        <>
           
           {/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
             HOME / AWARDS & RECOGNITION
          </p>

          <h1>
             Excellence
            <br />
            <span>Recognized.</span>
          </h1>

          <h3>
            Celebrating Our Achievements and Milestones.
          </h3>

          <p className="tss-hero-description">
              Every recognition represents our commitment
                to quality, innovation and customer satisfaction.
                Explore the awards and achievements that inspire
                us to keep moving forward.
          </p>

          <div className="tss-hero-actions">
            <a href="#awards-gallery">
              Explore Our Awards →
            </a>
          </div>
        </div>
      </section>

          {/* AWARDS GALLERY SECTION */}
          <section
            className="gallery-section"
            id="awards-gallery"
          >
            <div className="gallery-heading">
              <span>OUR ACHIEVEMENTS</span>

              <h2>Awards & Recognition</h2>

              <p>
                Discover our collection of achievements,
                recognitions and memorable milestones.
              </p>
            </div>

            <div className="gallery-grid">
              {awardImages.map((item) => (
                <div
                  className="gallery-card"
                  key={item.id}
                  onClick={() => setSelectedImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedImage(item);
                    }
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div className="gallery-overlay">
                    <h3>{item.title}</h3>
                    <span>View Award ↗</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* IMAGE LIGHTBOX */}
          {selectedImage && (
            <div
              className="gallery-lightbox"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="gallery-close"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image"
              >
                ×
              </button>

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
        </>
      )}

    </div>
  );
}
