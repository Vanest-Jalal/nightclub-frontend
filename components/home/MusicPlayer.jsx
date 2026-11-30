"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import SectionHeading from "../shared/SectionHeading";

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

  function selectGalleryTrack() {
    if (galleryIndex === activeIndex) {
      playMusic();
    } else {
      shouldPlay.current = true;
      setActiveIndex(galleryIndex);
    }
  }

  return (
    <section>
      {/* Overskrift + pink gradient */}
      <SectionHeading title="Night Club Track" />
      {/* Musiknummer */}
      <h3>{activeTrack.title}</h3>
      {/* Tidsvisning */}
      <p>
        {formatTime(currentTime)} / {formatTime(duration)}
      </p>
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
        className="accent-(--color-pink-500)"
        type="range"
        min={0}
        max={duration}
        value={currentTime}
        onChange={handleSeek}
      />

      {/* Afspilningsknapper */}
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

      {/* Lydstyrke */}
      <input
        className="accent-(--color-pink-500)"
        type="range"
        aria-label="Volume"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={handleVolume}
      />

      {/* Kunstnerbillede
      <Image
        src={activeTrack.image}
        alt={activeTrack.alt}
        width={activeTrack.width}
        height={activeTrack.height}
      /> */}

      {/* Kunstnergalleri */}
      <div>
        <Image
          src={galleryTrack.image}
          alt={galleryTrack.alt}
          width={galleryTrack.width}
          height={galleryTrack.height}
        />
        {galleryTrack.title}

        <button
          type="button"
          aria-label="Previous artist"
          onClick={previousGalleryTrack}
        >
          <Image
            src="/assets/icon/chevron-left.svg"
            alt=""
            width={24}
            height={24}
          />
        </button>

        <button
          type="button"
          aria-label="Next artist"
          onClick={nextGalleryTrack}
        >
          <Image
            src="/assets/icon/chevron-right.svg"
            alt=""
            width={24}
            height={24}
          />
        </button>

        <button
          type="button"
          aria-label="Play selected track"
          onClick={selectGalleryTrack}
        >
          <Image
            src="/assets/icon/Play_btn.svg"
            alt=""
            width={88}
            height={88}
          />
        </button>
      </div>
    </section>
  );
}
