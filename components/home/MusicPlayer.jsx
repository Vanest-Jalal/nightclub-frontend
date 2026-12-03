"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import SectionHeading from "../shared/SectionHeading";
import ArtistGallery from "./ArtistGallery";

/* Musiknumre */
const tracks = [
  {
    id: 1,
    title: "Black Box Funky",
    src: "/assets/media/black-box-funky.mp3",
    image: "/assets/content-img/track1.jpg",
    alt: "Girl listening to music",
    width: 233,
    height: 217,
  },

  {
    id: 2,
    title: "Euphoria",
    src: "/assets/media/euphoria.mp3",
    image: "/assets/content-img/track2.jpg",
    alt: "Guitar",
    width: 233,
    height: 217,
  },

  {
    id: 3,
    title: "Fashion Red Tape",
    src: "/assets/media/fashion-red-tape.mp3",
    image: "/assets/content-img/track4.jpg",
    alt: "Guy singing",
    width: 233,
    height: 217,
  },

  {
    id: 4,
    title: "Black Box Funky",
    src: "/assets/media/black-box-funky.mp3",
    image: "/assets/content-img/track1.jpg",
    alt: "Girl listening to music",
    width: 233,
    height: 217,
  },

  {
    id: 5,
    title: "Euphoria",
    src: "/assets/media/euphoria.mp3",
    image: "/assets/content-img/track2.jpg",
    alt: "Guitar",
    width: 233,
    height: 217,
  },

  {
    id: 6,
    title: "Euphoria",
    src: "/assets/media/euphoria.mp3",
    image: "/assets/content-img/track2.jpg",
    alt: "Guitar",
    width: 233,
    height: 217,
  },
];

/* Musikafspiller */
export default function MusicPlayer() {
  /* Afspillerens state */
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const activeTrack = tracks[activeIndex];
  const galleryTrack = tracks[galleryIndex];
  const audioRef = useRef(null);
  const shouldPlay = useRef(false);

  /* Afspilning ved nummerskift */
  useEffect(() => {
    if (shouldPlay.current) {
      playMusic();
    }
  }, [activeIndex]);

  /* Afspilning */
  function playMusic() {
    audioRef.current.play();
  }

  function pauseMusic() {
    audioRef.current.pause();
  }

  function handleClick() {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }

  /* Tidsformatering */
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    const formattedMinutes = String(minutes).padStart(
      2,
      "0",
    );
    const formattedSeconds = String(
      remainingSeconds,
    ).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}`;
  }

  /* Musiknavigation */
  function nextTrack() {
    shouldPlay.current = isPlaying;
    setActiveIndex(
      activeIndex === tracks.length - 1
        ? 0
        : activeIndex + 1,
    );
  }

  function previousTrack() {
    shouldPlay.current = isPlaying;
    setActiveIndex(
      activeIndex === 0
        ? tracks.length - 1
        : activeIndex - 1,
    );
  }

  /* Musiktidslinje */
  function handleSeek(event) {
    const newTime = Number(event.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }

  /* Lydstyrke */
  function handleVolume(event) {
    const newVolume = Number(event.target.value);
    audioRef.current.volume = newVolume;
    setVolume(newVolume);
  }

  /* Gallerinavigation */
  function nextGalleryTrack() {
    setGalleryIndex(
      galleryIndex === tracks.length - 1
        ? 0
        : galleryIndex + 1,
    );
  }

  function previousGalleryTrack() {
    setGalleryIndex(
      galleryIndex === 0
        ? tracks.length - 1
        : galleryIndex - 1,
    );
  }

  function selectGalleryTrack(index) {
    if (index === activeIndex) {
      playMusic();
    } else {
      shouldPlay.current = true;
      setActiveIndex(index);
    }
  }

  return (
    <section className="py-12 px-6">
      {/* Overskrift + pink gradient */}
      <SectionHeading title="Night Club Track" />
      <div className="lg:flex lg:max-w-4xl lg:mx-auto lg:gap-6 lg:items-center">
        {/* Kunstnerbillede */}
        <Image
          className="hidden lg:block"
          src={activeTrack.image}
          alt={activeTrack.alt}
          width={activeTrack.width}
          height={activeTrack.height}
        />
        <div className="lg:flex-1">
          {/* Musiknummer */}
          <h3 className="uppercase text-center text-(length:--font-size-event-meta) mb-8 lg:text-left">
            {activeTrack.title}
          </h3>

          {/* Lydafspiller */}
          <audio
            ref={audioRef}
            src={activeTrack.src}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onLoadedMetadata={() =>
              setDuration(audioRef.current.duration)
            }
            onTimeUpdate={() =>
              setCurrentTime(audioRef.current.currentTime)
            }
          />
          {/* Tidslinje */}
          <input
            aria-label="Playback position"
            className="w-full accent-(--color-pink-500)"
            type="range"
            min={0}
            max={duration}
            value={currentTime}
            onChange={handleSeek}
          />
          <div className="lg:flex lg:justify-between lg:items-center">
            {/* Tidsvisning */}
            <p className="text-center mt-4">
              {formatTime(currentTime)} /{" "}
              {formatTime(duration)}
            </p>

            {/* Afspilningsknapper */}
            <div className="flex items-center justify-center gap-6 mt-8">
              {/* Forrige nummer */}
              <button
                type="button"
                aria-label="Previous track"
                onClick={previousTrack}
              >
                <Image
                  src="/assets/icon/skip-back.svg"
                  alt=""
                  width={32}
                  height={32}
                />
              </button>

              {/* Play / Pause */}
              <button
                type="button"
                aria-label={
                  isPlaying ? "Pause music" : "Play music"
                }
                onClick={handleClick}
              >
                <Image
                  src={
                    isPlaying
                      ? "/assets/icon/circle-pause.svg"
                      : "/assets/icon/circle-play.svg"
                  }
                  alt=""
                  width="48"
                  height="48"
                />
              </button>

              {/* Næste nummer */}
              <button
                type="button"
                aria-label="Next track"
                onClick={nextTrack}
              >
                <Image
                  src="/assets/icon/skip-forward.svg"
                  alt=""
                  width={32}
                  height={32}
                />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Lydstyrkeikon */}
              <Image
                src="/assets/icon/volume-2.svg"
                alt=""
                width={24}
                height={24}
              />

              {/* Lydstyrke */}
              <input
                className="accent-(--color-pink-500) mt-8 mb-10 w-full lg:w-28"
                type="range"
                aria-label="Volume"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={handleVolume}
              />
            </div>
          </div>
        </div>
      </div>

      <ArtistGallery
        galleryTrack={galleryTrack}
        tracks={tracks}
        galleryIndex={galleryIndex}
        activeIndex={activeIndex}
        previousGalleryTrack={previousGalleryTrack}
        nextGalleryTrack={nextGalleryTrack}
        selectGalleryTrack={selectGalleryTrack}
      />
    </section>
  );
}
