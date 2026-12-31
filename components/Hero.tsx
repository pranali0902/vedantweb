 
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import SearchBar from "@/components/SearchBar";

const solutions = [
  { name: "Tally & Tally Prime", image: "/tally.jpg", alt: "Tally" },
  { name: "Zoho Solution", image: "/zoho.jpg", alt: "Zoho" },
  { name: "Cloud Solution", image: "/cloud.jpg", alt: "Cloud" },
  
  { name: "SAP", image: "/sap.jpg", alt: "SAP" },
];

export default function Hero() {
  const [activeSolution, setActiveSolution] = useState<number | null>(null);

  const selectedSolution =
    activeSolution !== null ? solutions[activeSolution] : null;

  return (
    <section className="hero" id="home">

      {/* FULL SCREEN SELECTED IMAGE */}
      {selectedSolution && (
        <div className="hero-dynamic-background">
          <Image
            src={selectedSolution.image}
            alt={selectedSolution.alt}
            fill
            priority
            sizes="100vw"
            className="hero-background-image"
          />
        </div>
      )}

      {/* NORMAL HOME PAGE CONTENT */}
      {!selectedSolution && (
        <>
          <video
            className="hero-background-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/background.mp4" type="video/mp4" />
          </video>

          <div className="hero-video-overlay" />
          <div className="hero-glow" />

          <div className="hero-grid">

            <div className="hero-brand">
              <div className="brand-logo">
                vedant<span>soft</span>
              </div>
            </div>

            <div className="hero-content">

              <h1>
                From <strong>Accounting</strong>
                <br />
                to <strong>Automation</strong>
              </h1>

              <p>
                The Certified Tally, ERP & Cloud Operating Partner for Growing Businesses
              </p>

              <div className="hero-search-wrapper">
                <SearchBar />
              </div>

               

               

              <div className="hero-actions">
                <Link href="/who-we-are" className="secondary-btn">
                  <Play size={16} />
                  Discover Vedant
                  <ArrowUpRight size={16} />
                </Link>
              </div>

            </div>
          </div>
        </>
      )}

      {/* BACK BUTTON */}
      {selectedSolution && (
  <>
    <div className="hero-dynamic-background">
      <Image
        src={selectedSolution.image}
        alt={selectedSolution.alt}
        fill
        priority
        sizes="100vw"
        className="hero-background-image"
      />
    </div>

    <button
      className="hero-image-back"
      onClick={() => setActiveSolution(null)}
      type="button"
    >
      ← Back to Home
    </button>
  </>
)}
    </section>
  );
}
