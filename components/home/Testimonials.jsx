"use client";

import Image from "next/image";
import { useState } from "react";
import SliderIndicators from "../shared/SliderIndicators";

/* Testimonials */
export default function Testimonials({ testimonials }) {
  const [activeIndex, setActiveIndex] = useState(0);

  /* Fejlhåndtering */
  if (testimonials.length === 0) {
    return null;
  }

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="relative py-12 px-6 text-center bg-[url(/assets/bg/footerbg.jpg)] bg-cover bg-center">
      {/* Baggrundsoverlay */}
      <div className="absolute inset-0 bg-(--color-black)/90"></div>
      <div className="relative z-10">
        {/* Gæstebillede */}
        <Image
          className="mx-auto"
          src={`${process.env.NEXT_PUBLIC_API_URL}${activeTestimonial.asset.url}`}
          alt={activeTestimonial.asset.alt}
          width={activeTestimonial.asset.width}
          height={activeTestimonial.asset.height}
        />

        {/* Gæstens navn */}
        <h3 className="uppercase mt-6 text-(length:--font-size-h2)">
          {activeTestimonial.name}
        </h3>

        {/* Anmeldelse */}
        <p className="text-(--color-gray-400) lg:max-w-4xl mx-auto">
          {activeTestimonial.content}
        </p>

        {/* Sociale medier */}
        <div className="flex justify-center gap-4 mt-6">
          <a href={activeTestimonial.facebook}>
            <Image
              src="/assets/icon/facebook.svg"
              alt="Facebook"
              width="48"
              height="48"
            />
          </a>
          <a href={activeTestimonial.twitter}>
            <Image
              src="/assets/icon/twitter.svg"
              alt="Twitter"
              width="48"
              height="48"
            />
          </a>
        </div>

        {/* Sliderindikatorer */}
        <SliderIndicators
          items={testimonials}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />
      </div>
    </section>
  );
}
