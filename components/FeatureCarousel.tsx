 
"use client";

import React from "react";

export interface Feature {
  title: string;
  description: string;
  image: string;
  category: string;
    video?: string;
}

interface FeatureCarouselProps {
  heading: string;
  description?: string;
  features: Feature[];
}

export default function FeatureCarousel({
  heading,
  description,
  features,
}: FeatureCarouselProps) {
  return (
    <section className="feature-section">

      <div className="feature-heading">
        <h2>{heading}</h2>
        {description && (
    <p className="feature-section-description">
      {description}
    </p>
  )}
      </div>

      <div className="feature-zigzag-list">

        {features.map((feature, index) => (
          <div
            className={`feature-zigzag-row ${
              index % 2 !== 0 ? "reverse" : ""
            }`}
            key={index}
          >

            {/* Information */}
            <div className="feature-zigzag-content">

              <span className="feature-category">
                {feature.category}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>

            {/* Large Image */}
            <div className="feature-zigzag-image">
                {feature.video ? (
    <video
      src={feature.video}
      autoPlay
      muted
      loop
      playsInline
      controls
    />
  ) : (
              <img
                src={feature.image}
                alt={feature.title}
              />
              )}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
