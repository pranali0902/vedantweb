 
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Users,
  BriefcaseBusiness,
  Globe,
  ArrowRight,
} from "lucide-react";

import "./spine.css";

const sections = {
  hr: {
    title: "Spine HR Suite",
    subtitle: (
      <>
        Complete Human Resource Management
        <br />
        Solution for Your Business
      </>
    ),
    cards: [
      "Recruitment",
      "On-Boarding",
      "Core HRIS & Payroll",
      "Employee Self Service",
      "Leave Management",
      "Attendance Management",
      "Expense Management",
      "Time Sheet",
      "Performance Management",
      "HR Help Desk",
      "Off-Boarding",
      "Visitors Management",
      "Performance Linked Benefits",
      "Training & Induction",
      "Claims & Reimbursement",
    ],
  },

  assets: {
    title: "Spine Assets",
    subtitle:
      "Monitor, Track and Manage Your Organizational Resources.",
    cards: [
      "Asset Management",
      "Asset Tracking",
      "Asset Allocation",
      "Asset Maintenance",
      "Asset Lifecycle",
      "Asset Reports",
    ],
  },

  international: {
    title: "International Spine HR Suite",
    subtitle:
      "A unified HR management experience designed for international workforce operations.",
    cards: [
      "Global HR Management",
      "Multi-Country Payroll",
      "Global Attendance",
      "International Leave",
      "Employee Self Service",
      "HR Reporting",
    ],
  },
};

type SectionKey = keyof typeof sections;

function SpineContent() {
  const searchParams = useSearchParams();

  const requestedSection = searchParams.get("section");

  const activeSection: SectionKey =
    requestedSection === "assets" ||
    requestedSection === "international"
      ? requestedSection
      : "hr";

  const currentSection = sections[activeSection];

  const [loading, setLoading] = useState(true);

  // OPENING LOADER
  useEffect(() => {
    setLoading(true);

    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [activeSection]);

  // SCROLL REVEAL
  useEffect(() => {
    if (loading) return;

    const elements =
      document.querySelectorAll(".spine-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("spine-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) =>
      observer.observe(element)
    );

    return () => observer.disconnect();
  }, [loading, activeSection]);

  return (
    <div className="spine-page">

      {/* OPENING LOADER */}
      {loading && (
        <div className="cloud-transition">
          <div className="cloud-box cloud-box-blue"></div>
          <div className="cloud-box cloud-box-cyan"></div>
          <div className="cloud-box cloud-box-pink"></div>
        </div>
      )}

      {!loading && (
        <>
          {/* HERO SECTION */}
          <section className="tss-hero">

            <div className="tss-hero-dots"></div>

            <div className="tss-hero-content">

              <p className="tss-breadcrumb">
                HOME / PRODUCTS / SPINE SOLUTIONS
              </p>
 
              <h1>
                <span>{currentSection.title}</span>
              </h1>

              <h3>{currentSection.subtitle}</h3>

              <p className="tss-hero-description">
                Powerful HR and Asset Management Solutions
                designed to simplify business operations
                and improve organizational productivity.
              </p>

              <div className="tss-hero-actions">
                <a href="#spine-dashboard">
                  Explore Solutions <ArrowRight size={18} />
                </a>
              </div>

            </div>
          </section>

          {/* DASHBOARD SECTION */}
          <section
            id="spine-dashboard"
            className="spine-wrapper"
          >

            {/* SIDEBAR */}
            <aside className="spine-sidebar spine-reveal">

              <h2>Spine Solutions</h2>

              <nav>
                <Link
                  href="/spine?section=hr"
                  className={
                    activeSection === "hr" ? "active" : ""
                  }
                >
                  <Users size={18} />
                  Spine HR Suite
                </Link>

                <Link
                  href="/spine?section=assets"
                  className={
                    activeSection === "assets" ? "active" : ""
                  }
                >
                  <BriefcaseBusiness size={18} />
                  Spine Assets
                </Link>

                <Link
                  href="/spine?section=international"
                  className={
                    activeSection === "international"
                      ? "active"
                      : ""
                  }
                >
                  <Globe size={18} />
                  International HR Suite
                </Link>
              </nav>

            </aside>

            {/* MAIN CONTENT */}
            <div className="spine-dashboard-content">

              <div className="spine-dashboard-heading spine-reveal">
                <p>OUR SOLUTIONS</p>
                <h2>{currentSection.title}</h2>
                <p>
                  {typeof currentSection.subtitle === "string"
                    ? currentSection.subtitle
                    : "Explore our comprehensive solutions for your business."}
                </p>
              </div>

              {/* SOLUTION CARDS */}
              <div className="spine-cards-grid">

                {currentSection.cards.map((card, index) => (
                  <div
                    className="spine-card spine-reveal"
                    key={card}
                    style={{
                      transitionDelay: `${index * 0.05}s`,
                    }}
                  >
                    <div className="spine-card-number">
                       
                    </div>

                    <h3>{card}</h3>

                    <p>
                      Explore our {card.toLowerCase()} solution
                      designed to improve business efficiency.
                    </p>

                    <a href="#mycontact">
                      Explore More <ArrowRight size={16} />
                    </a>
                  </div>
                ))}

              </div>

            </div>
          </section>
        </>
      )}

    </div>
  );
}

export default function SpinePage() {
  return (
    <Suspense
      fallback={
        <div className="spine-loading">
          Loading Spine Solutions...
        </div>
      }
    >
      <SpineContent />
    </Suspense>
  );
}
