 
import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export default function CloudPage() {
  return (
    <PageIntro
      title="CLOUD"
      subtitle="Smart Business Management"
    >
      <section className="product-features1">
        <div className="container">

          <div className="server-heading1">
            <h2>Explore Our Cloud Solutions</h2>
            <p>
              Access your business applications securely
              anytime, anywhere.
            </p>
          </div>

          <div className="whats-new-grid">

            <Link href="/tally-on-cloud" className="whats-new-item">
              <div className="whats-new-image">
                <img src="/cloud1.svg" alt="Tally on Cloud" />
              </div>
              <h2>Tally on Cloud</h2>
              <p>
                Access TallyPrime from anywhere and work
                with your team using secure cloud hosting.
              </p>
              <strong>Explore More →</strong>
            </Link>

            <Link href="/acronis-cloud-backup" className="whats-new-item">
              <div className="whats-new-image">
                <img src="/back1.jpg" alt="Acronis Cloud Backup" />
              </div>
              <h2>Acronis Cloud Backup</h2>
              <p>
                Protect business-critical data with advanced
                cloud backup and recovery solutions.
              </p>
              <strong>Explore More →</strong>
            </Link>

            <Link href="/marg-on-cloud" className="whats-new-item">
              <div className="whats-new-image">
                <img src="/erp1.png" alt="Marg on Cloud" />
              </div>
              <h2>Marg on Cloud</h2>
              <p>
                Run your Marg application on a secure cloud
                server anytime, anywhere and on any device.
              </p>
              <strong>Explore More →</strong>
            </Link>

          </div>
        </div>
      </section>
    </PageIntro>
  );
}
