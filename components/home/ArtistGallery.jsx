import Image from "next/image";
import SliderNavigation from "../shared/SliderNavigation";

/* Kunstnergalleri */
export default function ArtistGallery({
  galleryTrack,
  tracks,
  galleryIndex,
  activeIndex,
  previousGalleryTrack,
  nextGalleryTrack,
  selectGalleryTrack,
}) {
  return (
    <div>
      {/* Kunstnergalleri på mobil */}
      <div className="relative lg:hidden">
        <div className="relative">
          <Image
            className="w-full aspect-video object-cover"
            src={galleryTrack.image}
            alt={galleryTrack.alt}
            width={galleryTrack.width}
            height={galleryTrack.height}
          />
          <button
            type="button"
            aria-label="Play selected track"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            onClick={() => selectGalleryTrack(galleryIndex)}
          >
            <Image
              src="/assets/icon/Play_btn.svg"
              alt=""
              width={88}
              height={88}
            />
          </button>
        </div>

        <h3 className="uppercase text-center py-3 text-(length:--font-size-event-meta)">
          {galleryTrack.title}
        </h3>
        {/* Dekorative hjørner */}
        <div className="absolute top-0 left-0 w-14 h-14 bg-(--color-pink-500) [clip-path:polygon(0_0,_100%_0,_0_100%)]"></div>
        <div className="absolute bottom-0 right-0 w-14 h-14 bg-(--color-pink-500) [clip-path:polygon(100%_0,100%_100%,0_100%)]"></div>
      </div>

      {/* Kunstnergalleri på desktop */}
      <div className="hidden lg:flex lg:gap-6 lg:max-w-4xl lg:mx-auto">
        {tracks.map((track, index) => (
          <button
            type="button"
            className="flex-1 relative"
            key={track.id}
            onClick={() => selectGalleryTrack(index)}
          >
            <Image
              src={track.image}
              alt={track.alt}
              width={track.width}
              height={track.height}
            />

            {/* Vis kun play-ikonet på det aktive musiknummer */}
            {index === activeIndex && (
              <Image
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="/assets/icon/Play_btn.svg"
                alt=""
                width={48}
                height={48}
              />
            )}
          </button>
        ))}
      </div>
      <SliderNavigation
        onPrevious={previousGalleryTrack}
        onNext={nextGalleryTrack}
      />
    </div>
  );
}
