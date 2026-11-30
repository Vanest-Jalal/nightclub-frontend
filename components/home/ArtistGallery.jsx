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
  );
}
