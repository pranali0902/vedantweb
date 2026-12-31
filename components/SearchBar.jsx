
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const pages = [
     
    { name: "Tally Server", path: "/tally-server" },
    { name: "Tally Prime", path: "/tally-prime" },
    { name: "Zoho Books", path: "/zoho-books" },
    { name: "Zoho Inventory", path: "/zoho-inventory" },
    { name: "Zoho Invoice", path: "/zoho-invoice" },
    { name: "Cloud Solution", path: "/cloud-solution" },
    { name: "SAP Business One", path: "/sap-business-one" },
    { name: "SourcePro ERP& Vyapar", path: "/vyapar" },
    { name: "Web Development", path: "/web-development" },
  ];

  const filteredPages = pages.filter((page) =>
    page.name.toLowerCase().includes(query.toLowerCase().trim())
  );

  const handleSearch = (e) => {
    e.preventDefault();

    if (query.trim() && filteredPages.length > 0) {
      router.push(filteredPages[0].path);
      setQuery("");
    }
  };

  const handleNavigate = (path) => {
    router.push(path);
    setQuery("");
  };

  return (
    <div className="search-container">

      {/* SEARCH BAR */}
      <form className="home-search" onSubmit={handleSearch}>

        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search pages..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit">
           
        </button>

      </form>

      {/* AUTO SLIDER */}
      <div className="home-page-slider">

        {filteredPages.length > 0 ? (
          <div className="home-slider-track">

            {[0, 1].map((groupIndex) => (
              <div
                className="home-slider-group"
                key={groupIndex}
              >
                {filteredPages.map((page, index) => (
                  <button
                    key={`${groupIndex}-${index}-${page.name}`}
                    type="button"
                    className="home-page-link"
                    onClick={() => handleNavigate(page.path)}
                  >
                    {page.name}
                  </button>
                ))}
              </div>
            ))}

          </div>
        ) : (
          <p className="home-no-result">
            No pages found!
          </p>
        )}

      </div>

    </div>
  );
}
