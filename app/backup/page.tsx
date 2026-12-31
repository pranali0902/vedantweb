 
"use client";

import { useEffect, useRef, useState } from "react";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./acronis.css";
import MyContact1 from "@/app/mycontact1/page";

const acronisNavItems: NavItem[] = [
   
  { label: "About", id: "acronis-intro" },
  { label: "Features", id: "acronis-features" },
  { label: "Enquiry", id: "enquiryprime" },
];

const backupFeatures = [
  {
    title: "Enable quick and easy recovery with minimal IT intervention",
    description:
      "Speed up the recovery process of multiple workloads and minimize IT efforts by offloading the recovery to the end-users. By enabling the one-click recovery in the protection plan, you can easily empower non-technical end-users with a simplified, automated recovery of an entire workload.",
    image: "/back2.webp",
  },
  {
    title: "Achieve near-zero RPOs with continuous data protection",
    description:
      "Confidently offer your clients the data protection and rapid recovery options they want and need. By adding Backup to Acronis Cyber Protect Cloud, you can eliminate downtime while simultaneously protecting clients from advanced threats. Continuous data protection captures and backs up changes made in real-time from business-critical applications so no data is lost.",
    image: "/back3.webp",
  },
  {
    title: "Gain complete visibility into your clients’ protection",
    description:
      "Help your clients meet compliance and regulatory requirements by ensuring that all of their workloads are protected – from data to applications to systems. Acronis’ data backup software enables you to easily scan clients’ machines to identify unprotected files, applications, and workloads to proactively protect their data.",
    image: "/back4.webp",
  },
  {
    title: "Reduce the CPU/RAM consumption with off-host data processing",
    description:
      "Reduce the load on your client’s workloads by moving backups replication, validation, retention and conversion into VM operations to another machine. These operations can be scheduled independently from the protection plan, e.g. on a separate schedule. Additionally, you can ensure consistency and recoverability of backups with MI-assisted validation via boot screenshot analysis. The screenshots are auto-analyzed by an AI/MI engine, eliminating the need for any user interaction.",
    image: "/back5.webp",
  },
  {
    title: "Support even more workloads",
    description:
      "In addition to supporting Windows, Linux KVM, Mac, VMware, Hyper-V, Red Hat Virtualization, Citrix XenServer, Oracle, Microsoft 365, Google Workspace, Azure, and Amazon EC2 included in Acronis Cyber Protect Cloud, adding Backup extends that support to Microsoft SQL Server clusters, Microsoft Exchange clusters MariaDB, MySQL, Oracle DB, SAP HANA.",
    image: "/back5.webp",
  },
  {
    title: "Continuous data protection",
    description:
      "Ensure that users don’t lose work that is in-progress by defining a list of critical applications that they frequently use. Acronis’ agent monitors every change made in the listed applications and continuously backs it up in real-time, so no data is lost.",
    image: "/back5.webp",
  },
];

export default function AcronisPage() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "right" ? 350 : -350,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="acronis-page">

      {/* PAGE OPENING BOX ANIMATION */}
      {loading && (
        <div className="acronis-transition">
          <div className="acronis-box acronis-box-blue"></div>
          <div className="acronis-box acronis-box-cyan"></div>
          <div className="acronis-box acronis-box-pink"></div>
        </div>
      )}

      {!loading && (
        <>

           
           {/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
             ADVANCED DATA PROTECTION
          </p>

          <h1>
             ACRONIS CLOUD
            <br />
            <span>BACKUP.</span>
          </h1>

          <h3>
             Advanced Cloud Backup and Cyber Protection
          </h3>

          <p className="tss-hero-description">
             Protect your business-critical data with
                advanced cloud backup, reliable recovery
                and integrated cyber protection.
          </p>

          <div className="tss-hero-actions">
            <a href="#acronis-intro">
                Explore More →
            </a>
          </div>
        </div>
      </section>




          {/* SECTION NAVBAR */}
          <div className="acronis-section-navbar">
            <SectionNavbar items={acronisNavItems} />
          </div>


          {/* ACRONIS INTRODUCTION */}
          <section
            className="backup-section"
            id="acronis-intro"
          >

            <div className="server-headingp">

              <p className="acronis-small-heading">
                INTRODUCTION
              </p>

              <h2>
                Acronis <span>Cloud Backup</span>
              </h2>

              <h3>
                Best-in-breed cloud backup for MSP enhanced
                with cyber protection
              </h3>

              <p>
                To protect clients' business-critical data,
                backup is not enough – clients need an
                integrated approach to cyber protection.
                Paired with Acronis Cyber Protect Cloud,
                the Advanced Cloud Backup Pack enables you
                to extend the cloud backup capabilities
                your clients need to proactively protect
                their data.
              </p>

            </div>

            <div className="backup-image">
              <img
                src="/back1.jpg"
                alt="Acronis Cloud Backup"
              />
            </div>

          </section>


          {/* ACRONIS FEATURES CAROUSEL */}
          <section
            className="backup-features"
            id="acronis-features"
          >

            <div className="backup-features-heading">
              <p>OUR SOLUTIONS</p>
              <h2>
                Explore Acronis Cloud Backup Features
              </h2>
            </div>

            <div className="backup-carousel-wrapper">

              <button
                className="backup-arrow left"
                onClick={() => scroll("left")}
                aria-label="Previous"
              >
                &#8249;
              </button>

              <div
                className="backup-slider"
                ref={sliderRef}
              >
                {backupFeatures.map((feature, index) => (
                  <div
                    className="backup-card"
                    key={index}
                  >

                    <div className="backup-card-image">
                      <img
                        src={feature.image}
                        alt={feature.title}
                      />
                    </div>

                    <div className="backup-card-content">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>

                  </div>
                ))}
              </div>

              <button
                className="backup-arrow right"
                onClick={() => scroll("right")}
                aria-label="Next"
              >
                &#8250;
              </button>

            </div>

          </section>
          {/* SECTION 4: ENQUIRY / CONTACT */}
                    
                          <section
                            id="enquiryprime"
                            className="tss-enquiry-section"
                          >
                            <MyContact1 />
                          </section>

        </>
      )}

    </main>
  );
}
