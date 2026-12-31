 
"use client";

import { useState } from "react";
import Link from "next/link";

export default function TallyMegaMenu({ isDark }) {
  const [activeProduct, setActiveProduct] = useState("TALLY PRIME");

  const products = {
    "TALLY PRIME": {
      description:
        "Explore TallyPrime and discover smarter business solutions.",
      image: "/tally.jpg",
      theme: "#ffae00",
      links: [
        { name: "TallyPrime", url: "/tallyprime" },
        { name: "TallySoftware Server", url: "/tallyserver" },
        { name: "Why Tss", url: "/tss" },
        { name: "Tally-on Cloud", url: "/tally-on-cloud" },
      ],
    },

    ZOHO: {
      description:
        "Manage your business with smart Zoho solutions.",
      image: "/zoho.jpg",
      theme: "#3185e8",
      links: [
        { name: "Zoho Books", url: "/zoho1" },
        { name: "Zoho Invoice", url: "/zohoin" },
        { name: "Zoho Inventory", url: "/zohoven" },
        { name: "Zoho Payroll", url: "/zoho2" },
        { name: "Zoho Implementation", url: "/zoho3" },
      ],
    },

    CLOUD: {
      description:
        "Access your business data securely from anywhere.",
      image: "/cloud.jpg",
      theme: "#159b69",
      links: [
        { name: "Tally On Cloud", url: "/tally-on-cloud" },
        { name: "Margerp On Cloud", url: "/marg-on-cloud" },
        { name: "Backup On Cloud", url: "/backup" },
        { name: "TS Plus", url: "/ts" },
      ],
    },

     "UDAAN CRM": {
      image: "/crm.png",
  theme: "#9149d6",
  externalUrl: "https://udaancrm.com/",
},
  };

  const currentProduct = products[activeProduct];

  return (
    <div
  className={`product-mega-menu ${
    isDark ? "mega-dark" : "mega-light"
  }`}
  style={{
    "--menu-accent": currentProduct.theme,
  }}
>
      {/* LEFT SIDE */}

      <div className="product-menu-left">
  {Object.keys(products).map((product) => (
    <a
      key={product}
      href={
        product === "UDAAN CRM"
          ? "https://udaancrm.com/"
          : undefined
      }
      target={product === "UDAAN CRM" ? "_blank" : undefined}
      rel={product === "UDAAN CRM" ? "noopener noreferrer" : undefined}
      className={`product-menu-item ${
        activeProduct === product ? "active" : ""
      }`}
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
      }}
      onMouseEnter={() => setActiveProduct(product)}
      onFocus={() => setActiveProduct(product)}
      onClick={(e) => {
        if (product !== "UDAAN CRM") {
          e.preventDefault();
          setActiveProduct(product);
        }
      }}
    >
      {product}
    </a>
  ))}
</div>

      {/* RIGHT SIDE */}

      <div className="product-menu-right">

        <div className="product-menu-links">
          {(currentProduct.links || []).map((link) => (
  <Link
    href={link.url}
    key={link.name}
    className="product-submenu-link"
  >
    <span>{link.name}</span>
    <span className="submenu-arrow">›</span>
  </Link>
))}
        </div>

        {/* IMAGE AND DESCRIPTION */}

        <div className="product-menu-info">
          <img
            src={currentProduct.image}
            alt={activeProduct}
          />

          <p>{currentProduct.description}</p>
        </div>

      </div>
    </div>
  );
}
