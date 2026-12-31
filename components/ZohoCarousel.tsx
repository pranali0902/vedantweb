 
"use client";

import React from "react";

export interface Feature {
  title: string;
  description: string;
  image: string;
  category: string;
}

interface FeatureCarouselProps {
  heading: string;
  features: Feature[];
}

export default function ZohoCarousel({
  heading,
  features,
}: FeatureCarouselProps) {
  return (
    <section className="feature-section">
      <div className="feature-heading">
        <h2>{heading}</h2>
      </div>

      <div className="feature-slider">
        {features.map((feature, index) => (
          <div
            className={`feature-card ${
              index % 2 === 0 ? "left-image" : "right-image"
            }`}
            key={index}
          >
            <div className="feature-image">
              <img
                src={feature.image}
                alt={feature.title}
              />
            </div>

            <div className="feature-content">
              <span>{feature.category}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
