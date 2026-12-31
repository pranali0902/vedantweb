 import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export default function Tally() {
  return (
    <PageIntro
      title="TALLY"
      subtitle="Smart Business Management"
    >
      <section className="product-features1">

        <div className="main-tally">
          <h2>
            Get the best upgrade for your business
            with TallyPrime 7.1
          </h2>

          <img src="/tally.jpg" alt="TallyPrime" />
        </div>

        <div className="container">
          <h2>Explore TallyPrime</h2>

          <div className="whats-new-grid">

            <Link href="/tally/whats-new">
              <div className="whats-new-card">
                <h3>What's New</h3>
                <p>Explore the latest updates and features.</p>
              </div>
            </Link>

            <Link href="/tally/features">
              <div className="whats-new-card">
                <h3>Do More with TallyPrime</h3>
                <p>Discover powerful business features.</p>
              </div>
            </Link>

            <Link href="/tally/server">
              <div className="whats-new-card">
                <h3>TallyPrime Server</h3>
                <p>Explore server benefits and capabilities.</p>
              </div>
            </Link>

          </div>
        </div>

      </section>
    </PageIntro>
  );
}