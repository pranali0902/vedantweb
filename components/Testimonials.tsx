 
"use client";

import { useEffect, useState } from "react";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./testimonials.css";
import MyContact1 from "@/app/mycontact1/page";


interface Testimonial {
  name: string;
  designation: string;
  company: string;
  image: string;
  message: string;
}

interface ClientLogo {
  name: string;
  image: string;
}

const testimonialNavItems: NavItem[] = [
   
  { label: "Testimonials", id: "testimonials" },
  { label: "Happy Clients", id: "happy-clients" },
  { label: "Contact", id: "zoho-enquiry" },

  
];

const testimonials: Testimonial[] = [
  {
    name: "VIKAS PANDYA",
    designation: "Manager",
    company: "Quest Performance Additives India Pvt Ltd",
    image: "/test1.jpeg",
    message:
      "Add your approved customer testimonial here. Replace this text with the original customer feedback.",
  },
  {
    name: "VIRAJ SINGH",
    designation: "",
    company: "Viraj Steel Industries",
    image: "/test2.jpg",
    message:
      "Add your approved customer testimonial here. Replace this text with the original customer feedback.",
  },
  {
    name: "PRIYAL DAWDA",
    designation: "AVP Accounts",
    company: "Loyalty Rewards Mgmt Pvt Ltd",
    image: "/test3.png",
    message:
      "Add your approved customer testimonial here. Replace this text with the original customer feedback.",
  },
  {
    name: "PRAFUL SHAH",
    designation: "Owner",
    company: "SPLENDOUR DYESTUFF (INDIA)",
    image: "/test4.jpeg",
    message:
      "Add your approved customer testimonial here. Replace this text with the original customer feedback.",
  },
  {
    name: "ANANGHA JANGAM",
    designation: "",
    company: "MAKARAND M. JOSHI & CO.",
    image: "/test5.png",
    message:
      "Add your approved customer testimonial here. Replace this text with the original customer feedback.",
  },
];

const clientLogos: ClientLogo[] = [
  { name: "Regal Remedies", image: "/regal.png" },
  { name: "Sila", image: "/sila.webp" },
  { name: "Voltas", image: "/Voltas_logo.png" },
  { name: "Kiran", image: "/kiran.webp" },
  { name: "Loylt Rewardz", image: "/loylty rewards.png" },
  { name: "Mee Moms", image: "/menmom.png" },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // PAGE LOADER
 // PAGE LOADER
useEffect(() => {
  const timer = window.setTimeout(() => {
    setLoading(false);
  }, 1800);

  return () => window.clearTimeout(timer);
}, []);

  // AUTO TESTIMONIAL SLIDER
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <div className="testimonials-page">

     {/* PAGE TRANSITION LOADER */}
{loading && (
  <div className="about-transition">
    <div className="about-box about-box-blue"></div>
    <div className="about-box about-box-cyan"></div>
    <div className="about-box about-box-pink"></div>
  </div>
)}


      {/* PAGE CONTENT */}
      {!loading && (
        <>
           
          {/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
            HOME / TESTIMONIALS
          </p>

          <h1>
            Our Happy
            <br />
            <span>Clients.</span>
          </h1>

          <h3>
             Building Trust Through Technology.
          </h3>

          <p className="tss-hero-description">
             We believe in building long-term relationships
                by delivering reliable technology solutions
                and excellent customer experiences.
          </p>

          <div className="tss-hero-actions">
            <a href="#testimonials">
               Discover Our Clients →
            </a>
          </div>
        </div>
      </section>

          {/* SECTION NAVBAR */}
          <div className="testimonial-navbar">
            <SectionNavbar items={testimonialNavItems} />
          </div>

          {/* TESTIMONIAL SECTION */}
          <section
            className="testimonial-section"
            id="testimonials"
          >
            <div className="testimonial-gradient-bg" />

            <div className="testimonial-floating-circle circle-one" />
            <div className="testimonial-floating-circle circle-two" />
            <div className="testimonial-floating-circle circle-three" />

            <div className="testimonial-container">

              <div className="testimonial-heading">
                <span>WHAT OUR CLIENTS SAY</span>
                <h2>Testimonials</h2>
                <p>
                  Our clients&apos; feedback reflects the
                  relationships we build and the services we deliver.
                </p>
              </div>

              {/* TESTIMONIAL CARD */}
              <div className="testimonial-card">

                <div className="testimonial-quote-symbol">
                  “
                </div>

                <div className="testimonial-content">
                  <p className="testimonial-text">
                    {activeTestimonial.message}
                  </p>

                  <div className="testimonial-author">

                    <div className="testimonial-author-avatar">
                      <img
                        src={activeTestimonial.image}
                        alt={activeTestimonial.name}
                      />
                    </div>

                    <div className="testimonial-author-info">
                      <h3>{activeTestimonial.name}</h3>

                      {activeTestimonial.designation && (
                        <p>{activeTestimonial.designation}</p>
                      )}

                      <span>{activeTestimonial.company}</span>
                    </div>

                  </div>
                </div>
              </div>

              {/* SLIDER DOTS */}
              <div className="testimonial-dots">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    className={
                      activeIndex === index ? "active" : ""
                    }
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <div className="testimonial-counter">
                {String(activeIndex + 1).padStart(2, "0")}
                {" / "}
                {String(testimonials.length).padStart(2, "0")}
              </div>

            </div>
          </section>

          {/* HAPPY CLIENTS SECTION */}
          <section
            className="happy-clients-section"
            id="happy-clients"
          >
            <div className="happy-clients-container">

              <div className="happy-clients-heading">
                <span>OUR PARTNERS</span>
                <h2>Our Happy Clients</h2>
                <p>
                  We are proud to work with businesses
                  across different industries.
                </p>
              </div>

              <div className="client-slider">
                <div className="client-slider-track">

                  {[...clientLogos, ...clientLogos].map(
                    (client, index) => (
                      <div
                        className="client-slide"
                        key={`${client.name}-${index}`}
                      >
                        <img
                          src={client.image}
                          alt={client.name}
                        />
                      </div>
                    )
                  )}

                </div>
              </div>

            </div>
          </section>
          {/* ENQUIRY SECTION */}
          
                     
          <section
            id="zoho-enquiry"
            className="zoho-detail-section "
          >
            <MyContact1 />
          </section>
        </>
      )}
    </div>
  );
}
