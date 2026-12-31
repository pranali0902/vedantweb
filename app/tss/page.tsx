
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./tss.css";
import MyContact1 from "@/app/mycontact1/page";

const tssNavItems: NavItem[] = [
  { label: "What is TSS", id: "tss-introduction" },
  { label: "Key Benefits", id: "benefits" },
  { label: "Enquiry", id: "zoho-enquiry" },
];

const benefits = [
  {
    image: "/tss1.png",
    alt: "E-Way Bills",
    title: "Connected Services to Generate e-Way Bills Instantly",
    description:
      "Tally’s fully connected e-way bill solution is simple, seamless and reliable with zero manual work. Tally being one of the recognised ISO certified GSP (GST Suvidha Provider), TallyPrime directly integrates with the e-way portal to seamlessly generate e-way bill for you without the need to do it manually.",
    points: [
      "Instantly generate e-way bill for a single invoice or multiple invoices",
      "Extend, cancel and update e-way bill details online within TallyPrime",
      "Flexible to generate e-way bill along with e-invoice or separately as it suits your need",
      "Exclusive e-way bill report giving you a complete view of transactions and the status",
      "Supports offline generation of e-way bills to handle exigency cases",
    ],
  },
  {
    image: "/tss2.png",
    alt: "WhatsApp Services",
    title: "TallyPrime with WhatsApp",
    description:
      "Use TallyPrime with WhatsApp for a fast and secure way to stay connected with your customers and businesses.",
    points: [
      "Share invoices, orders, reports, and other documents directly from TallyPrime to WhatsApp",
      "Choose from PDF, JPEG or Excel formats for sharing documents",
      "Share invoices instantly and send ledger reports and reminder letters in bulk",
      "Get started with multiple pre-defined and approved message templates",
      "Use personalised message templates with customer names and invoice details",
      "Manage incoming customer messages through a dedicated WhatsApp inbox",
    ],
  },
  {
    image: "/tss3.png",
    alt: "E-Invoice",
    title: "Connected Services to Generate e-Invoice",
    description:
      "Generating and printing e-invoice is amazingly simpler with TallyPrime’s connected services. Tally being a recognised and ISO certified GSP (GST Suvidha Provider), TallyPrime directly integrates with IRP portal to seamlessly generate e-invoices.",
    points: [
      "Auto-generate e-invoice instantly",
      "Print IRN and QR code automatically with no changes to your invoicing process",
      "Flexibility to send individual, selective or bulk invoices to IRP",
      "Generate e-invoice along with the e-way bill, wherever applicable",
      "e-Invoice report to get a complete view of generated, pending and cancelled invoices",
    ],
  },
  {
    image: "/tss4.png",
    alt: "Business Reports",
    title: "Business Reports on Any Device, Anywhere",
    description:
      "Real-time and secure access to important business reports from a web browser, on any device, anywhere.",
    points: [
      "View your important business reports anywhere on a web browser",
      "Access your data anywhere while your data stays only with you",
      "Access Bills Receivable & Payable, Stock Summary, Sales/Purchase Register, Profit & Loss A/C and Balance Sheet",
      "Make business decisions faster than before",
      "Download an invoice or any report and share it on the go",
    ],
  },
  {
    image: "/tss5.png",
    alt: "Product Updates",
    title: "Product Updates",
    description:
      "Regular product updates ensure that your TallyPrime caters to your ever-changing business requirements.",
    points: [
      "Avail new product enhancements and major releases at frequent intervals",
      "Ensure compatibility with the latest technological and statutory changes",
    ],
  },
  {
    image: "/tss6.png",
    alt: "Digital Payment",
    title: "Digital Payment Request",
    description:
      "Integrate with payment gateways and enjoy the benefits of a single system to generate and manage payment links. What’s more? You can do it with UPI as well.",
    points: [
      "Supports integration with payment gateways such as PayU and Razorpay",
      "Add payment QR code and link on invoices, including bulk generation",
      "Generate payment links and share them with customers through email and SMS",
      "Add payment links from accounting reports, including bills outstanding reports",
      "Reconcile payments recorded in books by importing gateway statements",
    ],
  },
  {
    image: "/tss7.png",
    alt: "Banking and Payment",
    title: "Banking & Payment",
    description:
      "Experience smooth and easy banking using Banking and Payment Services provided through TSS.",
    points: [
      "Receive updates for all the latest cheque formats of banks available in your TallyPrime",
      "Automatically reconcile your books of accounts with bank statements",
      "Save time, manpower and money with quick and accurate reconciliation",
    ],
  },
  {
    image: "/tss8.png",
    alt: "Online Data Synchronisation",
    title: "Online Data Synchronisation",
    description:
      "Decentralisation of your books of accounts across branches is no more difficult. With TallyPrime’s data synchronisation, you can synchronise data across your head office and branches, factories or warehouses.",
    points: [
      "Exchange and consolidate data across branches at the click of a button",
      "Greater control on the direction of data synchronisation",
      "Synchronise data without needing to be connected live using on-demand synchronisation",
      "Complete visibility through consolidated reports of head office and branch office",
      "Easily reconcile payments recorded in books by importing gateway statements",
    ],
  },
  {
    image: "/tss9.png",
    alt: "Remote Access",
    title: "Remote Access",
    description:
      "24X7 business connectivity using our Remote Access Services and manage your business from anywhere in the world.",
    points: [
      "Get round-the-clock access to crucial information about your business performance",
      "Manage cash flows, bank accounts, stock positions or manufacturing timelines even when you are not in your office",
      "Create and modify business transactions and other details on the go",
      "Provide access to Chartered Accountants and their audit clerks to audit data",
    ],
  },
];

export default function TallyServer() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  // PAGE OPENING LOADER
  useEffect(() => {
    setLoading(true);

    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  // SCROLL ANIMATION
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-animation");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(
      ".server-row, .server-img1, .server-headingp"
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      {/* THREE BOX PAGE LOADER */}
      {loading && (
        <div className="about-transition">
          <div className="about-box about-box-blue"></div>
          <div className="about-box about-box-cyan"></div>
          <div className="about-box about-box-pink"></div>
        </div>
      )}

      <div className="tss-page">

        {/* HERO SECTION */}
        <section className="tss-opening">
          <div className="tss-dot-background" />

          <div className="tss-hero-content">
            <p className="tss-breadcrumb">
              Home / Solutions / Tally Software Services
            </p>

            <h1>
              Why New
              <br />
              <span>TSS?</span>
            </h1>

            <p className="tss-subtitle">
              Client-Server Architecture
            </p>

            <div className="tss-hero-buttons">
              <a href="#tss-introduction">
                Explore TSS   →
              </a>

              
            </div>
          </div>
        </section>

        {/* SECTION NAVBAR */}
        <div className="tss-section-navbar">
          <SectionNavbar items={tssNavItems} />
        </div>

        {/* MAIN CONTENT */}
        <section 
        id="tss-introduction"
        className="product-features2">
          <div className="container1">

            {/* INTRODUCTION */}
            <div
              className="server-headingp"
              id="tss-introduction"
            >
              <h2>What is TSS?</h2>

              <p>
                Tally Software Services (TSS) is a software
                subscription for a collection of services
                which add great value to your TallyPrime by
                giving you the latest developments in
                technology and statutory laws.
              </p>

              <p>
                Continuous product upgrades and updates,
                connectivity-driven functionalities such as
                online data exchange between your branches,
                remote access, seamless banking and payment
                services and much more, enhance your business
                performance by leaps and bounds.
              </p>
            </div>

            {/* KEY BENEFITS */}
            <div className="server-key" id="benefits">
              <div className="server-heading1">
                <h2>Key Benefits</h2>
                <p>
                  Explore the powerful features of Tally
                  Software Services.
                </p>
              </div>

              {/* ALL 9 BENEFITS */}
              {benefits.map((benefit, index) => (
                <div
                  className={`server-row ${
                    index % 2 !== 0 ? "reverse-row" : ""
                  }`}
                  key={benefit.title}
                >
                  <div className="server-img1">
                    <img
                      src={benefit.image}
                      alt={benefit.alt}
                      loading="lazy"
                    />
                  </div>

                  <div className="server-p1">
                    <span className="benefit-number">
                      
                    </span>

                    <h3>{benefit.title}</h3>

                    <p>{benefit.description}</p>

                    <ul>
                      {benefit.points.map((point, pointIndex) => (
                        <li key={pointIndex}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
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
      </div>
    </>
  );
}
