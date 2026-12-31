 
"use client";

import React, { useEffect, useState } from "react";

interface PageIntroProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
}

export default function PageIntro({
  title,
  subtitle,
  children,
}: PageIntroProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setAnimate(true);
    });

    return () => cancelAnimationFrame(timer);
  }, []);

  return (
    <>
      <section
        className={`page-intro ${animate ? "intro-active" : ""}`}
      >
        <div className="intro-bg"></div>

        <div className="intro-content">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </section>

      <div className="page-content">
        {children}
      </div>
    </>
  );
}
