"use client";

import { useState } from "react";
import FeaturedEventCard from "./FeaturedEventCard";
import SectionHeading from "../shared/SectionHeading";
import SliderIndicators from "../shared/SliderIndicators";

/* Featured Events */
export default function FeaturedEvents({ featuredEvents }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (featuredEvents.length === 0) {
    return null;
  }

  return (
    <section className="py-12 px-6 bg-[url(/assets/bg/slider_bg_overlay.png)] bg-cover bg-center">
      {/* Overskrift + pink gradient */}
      <SectionHeading title="Featured Events" />

      {/* Eventkort til mobil */}
      <div className="lg:hidden">
        <FeaturedEventCard
          event={featuredEvents[activeIndex]}
        />
      </div>

      {/* Eventkort til desktop */}
      <div className="hidden lg:flex gap-6 max-w-6xl mx-auto">
        <FeaturedEventCard
          event={featuredEvents[activeIndex]}
        />
        <FeaturedEventCard
          event={
            featuredEvents[
              (activeIndex + 1) % featuredEvents.length
            ]
          }
        />
      </div>
      {/* Sliderindikatorer */}
      <SliderIndicators
        items={featuredEvents}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </section>
  );
}
