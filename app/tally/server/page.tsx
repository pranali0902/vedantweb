 
"use client";

import { useEffect } from "react";
import PageIntro from "@/components/PageIntro";

export default function TallyServer() {

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-animation");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(
      ".server-row, .server-img"
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <PageIntro
      title="TALLYPRIME SERVER"
      subtitle="Client-Server Architecture"
    >

      <section className="product-features2">

        <div className="container1">

          {/* INTRODUCTION */}

          <div className="server-headingp">
            <h2>TallyPrime Server</h2>

            <p>
              Unleash the power of TallyPrime with a
              Client-Server Architecture.
            </p>

            <p>
              TallyPrime Server offers powerful data server
              capabilities over the Gold license. This
              server-based Data Architecture provides greater
              concurrency, secured data access and advanced
              monitoring capabilities.
            </p>
          </div>


          {/* MAIN SERVER IMAGE */}

          <div className="server-img">
            <img
              src="/server1.png"
              alt="TallyPrime Server"
            />
          </div>


          {/* KEY BENEFITS */}

          <div className="server-key" id="benefits">

            <div className="server-heading1">
              <h2>Key Benefits</h2>
            </div>


            {/* BENEFIT 1 */}

            <div className="server-row">

              <div className="server-img1">
                <img src="/server2.png" alt="High Concurrency" />
              </div>

              <div className="server-p1">
                <h3>High Concurrency</h3>

                <p>
                  Multiple users can simultaneously load
                  companies, save transactions, export reports,
                  print reports and import data without
                  experiencing downtime.
                </p>
              </div>

            </div>


            {/* BENEFIT 2 */}

            <div className="server-row">

              <div className="server-img1">
                <img src="/server3.png" alt="Secured by Design" />
              </div>

              <div className="server-p1">
                <h3>Secured by Design</h3>

                <p>
                  Providing controlled access to data files.
                  TallyPrime Server provides server-level
                  permissions and authorization for managing
                  company data, backup and restore operations.
                </p>
              </div>

            </div>


            {/* BENEFIT 3 */}

            <div className="server-row">

              <div className="server-img1">
                <img src="/server4.png" alt="High Reliability" />
              </div>

              <div className="server-p1">
                <h3>High Reliability</h3>

                <p>
                  Continue recording transactions or viewing
                  reports while taking backups without
                  compromising speed, access or accuracy.
                  This helps minimize system unavailability.
                </p>
              </div>

            </div>


            {/* BENEFIT 4 */}

            <div className="server-row">

              <div className="server-img1">
                <img
                  src="/server5.png"
                  alt="Business Process Optimization"
                />
              </div>

              <div className="server-p1">
                <h3>Business Process Optimization</h3>

                <p>
                  Comprehensive monitoring capabilities allow
                  authorized users to manage sessions, monitor
                  user activities and optimize system usage
                  for enhanced productivity.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </PageIntro>
  );
}
