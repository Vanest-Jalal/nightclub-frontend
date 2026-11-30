import Image from "next/image";

/* Kunstnergalleri */
export default function ArtistGallery({
  galleryTrack,
  previousGalleryTrack,
  nextGalleryTrack,
  selectGalleryTrack,
}) {
  return (
    <div>
      <div className="relative">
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

        <h3 className="uppercase text-center py-3 text-(length:--font-size-event-meta)">
          {galleryTrack.title}
        </h3>
        {/* Dekorative hjørner */}
        <div className="absolute top-0 left-0 w-14 h-14 bg-(--color-pink-500) [clip-path:polygon(0_0,_100%_0,_0_100%)]"></div>
        <div className="absolute bottom-0 right-0 w-14 h-14 bg-(--color-pink-500) [clip-path:polygon(100%_0,100%_100%,0_100%)]"></div>
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <button
          type="button"
          aria-label="Previous artist"
          className="border border-(--color-white) p-3"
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
          className="border border-(--color-white) p-3"
          onClick={nextGalleryTrack}
        >
          <Image
            src="/assets/icon/chevron-right.svg"
            alt=""
            width={24}
            height={24}
          />
        </button>
      </div>
    </div>
  );
}
