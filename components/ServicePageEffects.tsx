
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function ServicePageEffects() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {loading && (
        <div className="services-transition">

          <div className="services-box services-box-blue"></div>

          <div className="services-box services-box-cyan"></div>

          <div className="services-box services-box-pink"></div>

        </div>
      )}
    </>
  );
}
