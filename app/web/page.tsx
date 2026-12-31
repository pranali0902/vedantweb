 
"use client";

import { useEffect, useState } from "react";
import "./web-development.css";

export default function WebDevelopmentPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {/* OPENING LOADER */}
      {loading && (
        <div className="web-transition">
          <div className="web-box web-box-blue"></div>
          <div className="web-box web-box-cyan"></div>
          <div className="web-box web-box-pink"></div>
        </div>
      )}

      {!loading && (
        <main className="web-development-page">

          {/* HERO SECTION */}
          <section className="tss-hero">

            <div className="tss-hero-dots"></div>

            <div className="tss-hero-content">

              <p className="tss-breadcrumb">
                HOME / SERVICES / WEB DEVELOPMENT
              </p>

              <h1>
                Professional <span>Web Development</span>
                <br />
                
              </h1>

              

              <p className="tss-hero-description">
                At Vedant Soft, we create modern, responsive, and
                user-friendly websites that help businesses grow online.
                Our web development solutions combine attractive designs,
                powerful functionality, and the latest technologies to
                deliver outstanding digital experiences.
              </p>
<br></br>
              <a href="/mycontact" className="web-contact-btn">
                Get Started →
              </a>

            </div>

            

          </section>


          {/* INTRODUCTION SECTION */}
          <section className="web-intro">

            <h2>
              Vedant Soft - Your Trusted Web Development Partner
            </h2>

            <p>
              How will investing in a website benefit my business?
              If you have this question stuck in your mind, read further
              to get a clear and honest answer. Whether a small business
              or a well-known brand, every business needs a website that
              represents the business and interacts with its users.
              The number of companies shifting to online presence has
              shot up at a great rate.

              Before investing, you need to know about the market.
              Post-pandemic surveys represent a visibly massive shift
              from offline business to online which has caused a
              200$ million shift in the market. These stats are clear
              answers to why you need a website for your brand.
              This is the reason why you see a rise in website
              development agencies in India because where there is
              demand, there is supply.
            </p>

            <p>
              At Vedant Soft, we specialize in developing customized
              websites that match your business goals. Whether you need
              a business website, e-commerce platform, or a dynamic
              web application, our team delivers reliable solutions.
            </p>

          </section>


          {/* SERVICES SECTION */}
          <section className="web-services">

            <h2>Steps we use to Create Your Website</h2>

            <div className="web-steps-container">

              <p>
                <strong>Step-1 Planning and Research:</strong>
                Whenever a project starts, it starts with planning.
                We believe in collaboration and this is why we take a
                session to discuss the goals and targets regarding the
                business. The type of website you need and your
                expectations regarding the results.
              </p>

              <p>
                <strong>Step-2 Designing:</strong>
                The next step is to convert your vision into an
                aesthetically appealing website. This step includes
                the development of wire framing the outline of the
                website. In this part, we work closely on the User
                Experience and User Interface part to enhance the
                look and feel of the website.
              </p>

              <p>
                <strong>Step-3 Development:</strong>
                Development works on two parts, the front end, and
                back end both of which include coding. In the front
                end we code the user interface of the website using
                programming languages like HTML, CSS, and JavaScript.
                In the backend, we code the internal functions and
                features of a website using languages like PHP,
                Python, or Ruby.
              </p>

              <p>
                <strong>Step-4 Testing:</strong>
                In this step, we test various aspects of the website.
                We check the functionality ensuring all the features
                are working properly or not. We check if the website
                is user-friendly or not and loading time or response time.
              </p>

              <p>
                <strong>Step-5 Deployment:</strong>
                Once the Development and testing are done, the website
                is ready to be deployed on search engines.
              </p>

              <p>
                <strong>Step-6 Maintenance and Updates:</strong>
                The work does not end on the deployment part.
                After the launch, we are responsible for maintaining
                the website, regulating traffic, and also introducing
                needed updates timely to keep up with societal trends.
              </p>

              <p>
                These are the steps through which we create magic
                being a web development company in India. If you are
                aiming to launch a website for yourself, get yourself
                a one-of-a-kind website from Vedant Soft today!
              </p>

            </div>
          </section>


          {/* TECHNOLOGIES SECTION */}
          <section className="web-technologies">

            <h2>Technologies We Work With</h2>

            <div className="web-tech-list">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>React JS</span>
              <span>Next.js</span>
              <span>Node.js</span>
              <span>Python</span>
              <span>MySQL</span>
            </div>

          </section>

        </main>
      )}
    </>
  );
}
