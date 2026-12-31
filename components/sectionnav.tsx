
"use client";

import { useEffect, useState } from "react";
import "./sectionnav.css";

export interface NavItem {
  label: string;
  id: string;
}

interface SectionNavbarProps {
  items: NavItem[];
}

export default function SectionNavbar({
  items,
}: SectionNavbarProps) {
  const [active, setActive] = useState(items[0]?.id || "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top -
              b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-75px 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();

    const section = document.getElementById(id);

    if (section) {
      setActive(id);

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <nav className="section-navbar">
      <div className="section-navbar-inner">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(event) => handleClick(event, item.id)}
            className={
              active === item.id
                ? "section-nav-link active"
                : "section-nav-link"
            }
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
