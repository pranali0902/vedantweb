 "use client";

import { useEffect, useState } from "react";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./tally-on-cloud.css";
import MyContact1 from "@/app/mycontact1/page";

const cloudNavItems: NavItem[] = [
  { label: "About", id: "cloud-hero" },
  { label: "Features", id: "tally-on-cloud" },
  { label: "Enquiry", id: "enquiryprime" },
];

export default function TallyOnCloud() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="tally-cloud-page">

      {/* PAGE OPENING ANIMATION */}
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
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
              SMART BUSINESS SOLUTION
          </p>

          <h1>
            TALLY ON
            <br />
            <span>CLOUD.</span>
          </h1>

          <h3>
             Access Your Business Anytime, Anywhere
          </h3>

          <p className="tss-hero-description">
              Manage your business accounts securely from anywhere.
                Experience flexibility, accessibility and efficiency
                with Tally on Cloud.
          </p>

          <div className="tss-hero-actions">
            <a href="#tally-on-cloud">
              Explore Features
            </a>
          </div>
        </div>
      </section>

          {/* SECTION NAVBAR */}
          <div className="cloud-section-navbar">
            <SectionNavbar items={cloudNavItems} />
          </div>

          {/* SECTION 1: WHAT IS TALLY on cloud */}

      <section
        id="cloud-hero"
        className="tss-content-section"
      >
        <div className="tss-container tss-reveal">

          <p className="tss-small-heading">
            
          </p>

          <h2>
            What is Tally On Cloud? 
          </h2>

          <p className="tss-intro-text">
            TallyPrime Server offers powerful data server capabilities over the Gold license. This server-based Data Architecture unleashes greater concurrency, secured data access, and advanced monitoring capabilities. TallyPrime Server is truly an Enterprise Class Product that helps fast-growing medium and large businesses improve their business efficiencies.
          </p>

           

        </div>
        <div className="zoho-overview-image">
      <img
        src="/cloudp1.webp"
        alt="Zoho Books Accounting Software"
      />
    </div>

      </section>

          {/* FEATURES SECTION */}
          <section
            className="product-features1"
            id="tally-on-cloud"
          >
            <div className="container">

              <div className="server-heading">
                <h2>FEATURE OF TALLY ON CLOUD</h2>
                <p>
                  Powerful cloud solutions to manage your business
                  anytime, anywhere.
                </p>
              </div>

              <div className="whats-new-grid">

                {/* इथे तुमचे आधीचे सर्व 9 feature cards ठेवा */}
                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud1.svg" alt="Collaborate with users" />
                  </div>
                  <h2>Collaborate with all the users and branch locations</h2>
                  <p>
                    With your business data being hosted on AWS cloud,
                    it helps all the users to log in and work simultaneously
                    from anywhere. What's more? Even in case you have
                    different users at multiple locations, they can still
                    login and work directly on the same data.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud2.svg" alt="Access TallyPrime" />
                  </div>
                  <h2>Access to all features of TallyPrime from anywhere</h2>
                  <p>
                    With this solution, you can create invoices, view
                    reports, generate GST returns and do all that is
                    required to manage your business efficiently, no
                    matter where you or your team is. As an owner,
                    you will always get a consolidated view of your
                    business at any given point in time whether you
                    are at your workplace or elsewhere.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud3.svg" alt="Secure business data" />
                  </div>
                  <h2>Secure access to business data on cloud</h2>
                  <p>
                    Security is built into every component of the
                    solution from user authentication using a
                    separate password and secure PIN for every user
                    to password protected backups, onboarding,
                    operations, and management, and more. The
                    best part is that your data is automatically
                    backed up, so you need not worry about data loss
                    even in exceptional situations.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud4.png" alt="Any Device" />
                  </div>
                  <h2>Any Device</h2>
                  <p>
                    Access from Windows, Mac, Linux and iOS devices,
                    anytime, anywhere! Hosted on world class data
                    centre infrastructure with 99.99 percent uptime.
                    Your Tally ERP is available 24/7.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud5.svg" alt="Reliability" />
                  </div>
                  <h2>Reliability</h2>
                  <p>
                    While you are familiar with the trust and simplicity
                    of Tally products, in AWS you will find expertise
                    in cloud platforms. It can also easily scale to
                    meet high caseload periods like financial year end.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud6.svg" alt="Affordability" />
                  </div>
                  <h2>Affordability</h2>
                  <p>
                    The solution will be available to you at very
                    affordable price points, worked out especially
                    for the needs of your business.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud7.png" alt="Cloud Printer" />
                  </div>
                  <h2>Cloud Printer</h2>
                  <p>
                    Supports printing on local printers and from
                    one location to another location. Centralised
                    printer installation.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud8.png" alt="Cloud Backup" />
                  </div>
                  <h2>Cloud Backup</h2>
                  <p>
                    With Tally On Cloud your Tally data backup is
                    taken on the cloud, enabling you to retrieve
                    the backup easily. Data will be downloaded
                    on a scheduled basis to your backup device.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="Server Management" />
                  </div>
                  <h2>Seamless Server Management</h2>
                  <p>
                    Seamless Data Management: Upload existing data
                    directly. Seamless Tally Management: Install
                    and reinstall Tally software. Seamless User
                    Management: Manage users, passwords and roles.
                  </p>
                </div>


              </div>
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