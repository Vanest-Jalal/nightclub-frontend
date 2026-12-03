"use client";

import { useState } from "react";

import SectionHeading from "../shared/SectionHeading";
import SliderNavigation from "../shared/SliderNavigation";

const videos = [
  { id: 1, src: "/assets/media/video-dj-crowd1.mp4" },

  {
    id: 2,
    src: "/assets/media/video-dj-crowd-2.mp4",
  },
];

export default function LatestVideo() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeVideo = videos[activeIndex];

  function nextVideoTrack() {
    setActiveIndex(
      activeIndex === videos.length - 1
        ? 0
        : activeIndex + 1,
    );
  }

  function previousVideoTrack() {
    setActiveIndex(
      activeIndex === 0
        ? videos.length - 1
        : activeIndex - 1,
    );
  }

  return (
    <section className="py-12 px-6 bg-[url(/assets/bg/pattern_small.jpg)] bg-cover bg-center">
      <SectionHeading title="Latest Video" />
      {/* Videoafspiller */}
      <div className="relative lg:max-w-5xl lg:mx-auto">
        <video
          src={activeVideo.src}
          controls
          className="w-full aspect-video object-cover"
        ></video>

        {/* Dekorative hjørner */}
        <div className="absolute top-0 left-0 w-12 h-12 bg-(--color-pink-500) [clip-path:polygon(0_0,_100%_0,_0_100%)]"></div>
        <div className="absolute bottom-0 right-0 w-12 h-12 bg-(--color-pink-500) [clip-path:polygon(100%_0,100%_100%,0_100%)]"></div>
      </div>

      {/* Navigationsknapper */}
      <SliderNavigation
        onPrevious={previousVideoTrack}
        onNext={nextVideoTrack}
      />
    </section>
  );
}
