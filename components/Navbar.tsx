
"use client";

import { useEffect, useState } from "react";
import TallyMegaMenu from "@/components/TallyMegaMenu";
import Link from "next/link";

import {
  Home,
  Grid2X2,
  Building2,
  Mail,
} from "lucide-react";

export default function Navbar() {
 const [isDark, setIsDark] = useState(false);

useEffect(() => {
  const updateNavbarTheme = () => {
    const sections = document.querySelectorAll(
      "[data-navbar-theme]"
    );

    let activeTheme = "light";

    const checkPosition = 120;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();

      if (
        rect.top <= checkPosition &&
        rect.bottom > checkPosition
      ) {
        activeTheme =
          section.getAttribute("data-navbar-theme") || "light";
      }
    });

    setIsDark(activeTheme === "dark");
  };

  updateNavbarTheme();

  window.addEventListener("scroll", updateNavbarTheme, {
    passive: true,
  });

  window.addEventListener("resize", updateNavbarTheme);

  return () => {
    window.removeEventListener("scroll", updateNavbarTheme);
    window.removeEventListener("resize", updateNavbarTheme);
  };
}, []);

  return (
    <aside
      className={`side-rail ${
        isDark ? "side-rail-dark" : "side-rail-light"
      }`}
    >
      {/* VS LOGO */}
      <Link href="/" className="side-rail-logo">
        <span>VS</span>
      </Link>

      <nav className="side-rail-links">

        {/* Home */}
        <Link href="/#home" className="side-rail-link">
          <Home size={22} strokeWidth={1.6} />
          <span>Home</span>
        </Link>

        {/* Company */}
        <div className="side-rail-service-group company-group">
          <div className="side-rail-link">
            <Building2 size={22} strokeWidth={1.6} />
            <span>Company</span>
          </div>

          <div className="side-rail-service-menu company-mega-dropdown">
            <div className="service-menu-links">
              <Link href="/who-we-are">About Us</Link>
              <Link href="/testimonials">Testimonials</Link>
              <Link href="/Gallery">Gallery</Link>
              <Link href="/award">Award</Link>
                
                
            </div>

            <div className="service-menu-image">
              <img src="/nav.webp" alt="Company" />
              <p>
                Discover our company, our vision,
                and the people behind our success.
              </p>
            </div>
          </div>
        </div>
 {/* product */}
        <div className="side-rail-service-group company-group">
  <div className="side-rail-link">
    <Grid2X2 size={22} strokeWidth={1.6} />
    <span>Products</span>
  </div>

  <div
    className={`side-rail-service-menu products-mega-dropdown ${
      isDark ? "mega-dark" : "mega-light"
    }`}
  >
    <div className="product-menu-content">
      <TallyMegaMenu isDark={isDark} />
    </div>
  </div>
</div>
        {/* Services */}
        <div className="side-rail-service-group company-group">
          <div className="side-rail-link">
            <Grid2X2 size={22} strokeWidth={1.6} />
            <span>Services</span>
          </div>

          <div className="side-rail-service-menu company-mega-dropdown">
            <div className="service-menu-links">
              <Link href="/services/tally-amc">
                AMC/ASC
              </Link>

              <Link href="/services/implementation">
                Implementation
              </Link>

              <Link href="/services/corporate-training">
                Corporate Training
              </Link>

              <Link href="/services/customization">
                Tally Customization
              </Link>

              <Link href="/web">
                Web Development
              </Link>
            </div>

            <div className="service-menu-image">
              <img src="/nav.webp" alt="Our Services" />
              <p>
                Professional services designed to
                simplify and improve your business.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <Link href="/mycontact" className="side-rail-link">
          <Mail size={22} strokeWidth={1.6} />
          <span>Contact Us</span>
        </Link>

      </nav>
    </aside>
  );
}
