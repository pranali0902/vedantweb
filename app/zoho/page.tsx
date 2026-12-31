import PageIntro from "@/components/PageIntro";
import ZohoCarousel from "@/components/ZohoCarousel";
import { features, secondFeatures } from "@/data/zohoFeatures";

export default function ZohoPage() {
  return (
    <PageIntro
      title="ZOHO"
      subtitle="Smart Business Management"
    >
      <main>

        {/* SECTION 1 - ZOHO INVOICE */}
        <ZohoCarousel
          heading="Why choose Zoho Invoice?"
          features={features}
        />

        {/* SECTION 2 - ZOHO PAYROLL */}
        <h2 className="zoho-inventory-heading">
          Zoho Payroll
        </h2>

        <ZohoCarousel
          heading="Powerful Payroll Solutions for Every Business"
          features={secondFeatures}
        />

        {/* SECTION 3 - ZOHO PARTNER */}
        <section className="zoho-info-section">

          <div className="zoho-info-image">
            <img src="/zoho11.png" alt="Zoho Inventory" />
          </div>

          <div className="zoho-info-content">
            <h2>
              Vedant Soft Most Trusted Zoho Partner in India
            </h2>

            <p>
              The capabilities of the Zoho ecosystem are endless.
              Finding out which Zoho applications best suit your
              business is important. Our expert Zoho team helps
              you choose, implement and manage the right solutions.
            </p>

            <p>
              We provide Zoho CRM, Zoho Creator, Zoho One,
              Zoho Books, Zoho Desk and Zoho Inventory services.
            </p>

            <p>
              Our implementation specialists understand your
              business goals and customize Zoho solutions
              to meet your requirements.
            </p>
          </div>

          <div className="zoho-info-image">
            <img src="/zohoim.png" alt="Zoho Dashboard" />
          </div>

        </section>

      </main>
    </PageIntro>
  );
}