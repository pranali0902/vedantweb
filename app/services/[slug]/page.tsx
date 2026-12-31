
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicesData } from "../services-data";
import ServicePageEffects from "@/components/ServicePageEffects";

import "./services.css";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;

  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return (
    <main className={`services-page service-${slug}`}>

      {/* BOX OPENING ANIMATION */}
      <ServicePageEffects />
       
      {/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
            OUR SERVICES
          </p>

          <h1>
             <span>{service.title}</span>
            
          </h1>

          <h3>
           Smart Business Management Solutions
          </h3>

           

           
        </div>
      </section>

      {/* SIDEBAR + SERVICE CONTENT */}
      <section className={`services-section service-${slug}`}>

        {/* LEFT SIDEBAR */}
        <aside className="services-sidebar">

          <h4 className="services-heading">
            <span></span>
            OUR SERVICES
          </h4>

          <div className="services-menu">

            {Object.entries(servicesData).map(([key, item]) => (
              <Link
                key={key}
                href={`/services/${key}`}
                className={`service-btn ${
                  slug === key ? "active" : ""
                }`}
              >
                {item.title === "TALLY ANNUAL MAINTENANCE CONTRACT"
                  ? "Tally AMC"
                  : item.title === "ONLINE & ONSITE"
                  ? "Online & Onsite"
                  : item.title === "CORPORATE TRAINING"
                  ? "Corporate Training"
                  : item.title}
              </Link>
            ))}

          </div>

        </aside>

        {/* RIGHT CONTENT */}
        <article className="services-content">

          <h2>{service.title}</h2>

          {/* INTRODUCTION */}
          {service.description.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {/* SERVICE IMAGE */}
          {service.image && (
            <div className="service-image">

              <Image
                src={service.image}
                alt={service.imageAlt || service.title}
                width={900}
                height={500}
                priority
              />

            </div>
          )}

          {/* ADDITIONAL INFORMATION */}
          {service.sections
            .filter(
              (section) =>
                section.heading.trim() ||
                section.paragraphs.some((p) => p.trim())
            )
            .map((section, index) => (
              <section className="service-extra" key={index}>

                {section.heading.trim() && (
                  <h2>{section.heading}</h2>
                )}

                {section.paragraphs
                  .filter((paragraph) => paragraph.trim())
                  .map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}

              </section>
            ))}

        </article>

      </section>

    </main>
  );
}
