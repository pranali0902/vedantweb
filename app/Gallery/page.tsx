 "use client";

import React, { useEffect, useState } from "react";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./gallery.css";

interface GalleryImage {
  id: number;
  image: string;
  title: string;
}

const galleryNavItems: NavItem[] = [
  
  { label: " ", id: "gallery-content" },
];

const galleryImages: GalleryImage[] = [
  { id: 1, image: "/ph1.jpeg", title: "Gallery Image 1" },
  { id: 2, image: "/ph2.jpeg", title: "Gallery Image 2" },
  { id: 3, image: "/ph3.jpeg", title: "Gallery Image 3" },
  { id: 4, image: "/ph4.jpeg", title: "Gallery Image 4" },
  { id: 5, image: "/ph5.jpeg", title: "Gallery Image 5" },
  { id: 6, image: "/ph6.jpeg", title: "Gallery Image 6" },
  { id: 7, image: "/ph7.jpg", title: "Gallery Image 7" },
  { id: 8, image: "/ph8.jpg", title: "Gallery Image 8" },
  { id: 9, image: "/ph9.jpeg", title: "Gallery Image 9" },
  { id: 11, image: "/ph11.jpg", title: "Gallery Image 11" },
  { id: 12, image: "/ph12.jpeg", title: "Gallery Image 12" },
  { id: 13, image: "/ph13.jpeg", title: "Gallery Image 13" },
  { id: 14, image: "/ph14.jpeg", title: "Gallery Image 14" },
  { id: 15, image: "/ph15.jpeg", title: "Gallery Image 15" },
  { id: 16, image: "/ph16.jpeg", title: "Gallery Image 16" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] =
    useState<GalleryImage | null>(null);

  const [loading, setLoading] = useState(true);

  // PAGE OPENING LOADER
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="gallery-page">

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
             HOME / GALLERY
          </p>

          <h1>
             Moments That
            <br />
            <span>Tell Our Story.</span>
          </h1>

          <h3>
             Explore Our Journey Through Pictures.
          </h3>

          <p className="tss-hero-description">
             Take a look at our memorable moments, events,
                achievements and experiences that reflect
                our journey and growth.
          </p>

          <div className="tss-hero-actions">
            <a href="#gallery-content">
              Explore Gallery →
            </a>
          </div>
        </div>
      </section>

          {/* GALLERY SECTION */}
          <section
            className="gallery-section"
            id="gallery-content"
          >
            <div className="gallery-heading">
              <span>OUR GALLERY</span>

              <h2>Explore Our Gallery</h2>

              <p>
                Discover our collection of memorable moments
                and beautiful photographs.
              </p>
            </div>

            <div className="gallery-grid">
              {galleryImages.map((item) => (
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
                    <span>View Image ↗</span>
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