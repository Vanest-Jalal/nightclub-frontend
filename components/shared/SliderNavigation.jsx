import Image from "next/image";

export default function SliderNavigation({
  onPrevious,
  onNext,
  sideArrows = false,
}) {
  return (
    <div
      className={`flex justify-center gap-4 mt-8 lg:pointer-events-none 
    ${
      sideArrows
        ? "lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:inset-x-0 lg:justify-between lg:mt-0"
        : ""
    }`}
    >
      {/* Venstre pil*/}
      <button
        type="button"
        aria-label="Previous slide"
        className="border border-(--color-white) p-3 pointer-events-auto"
        onClick={onPrevious}
      >
        <Image
          src="/assets/icon/chevron-left.svg"
          alt=""
          width={24}
          height={24}
        />
      </button>

      {/* Højre pil*/}
      <button
        type="button"
        aria-label="Next slide"
        className="border border-(--color-white) p-3 pointer-events-auto"
        onClick={onNext}
      >
        <Image
          src="/assets/icon/chevron-right.svg"
          alt=""
          width={24}
          height={24}
        />
      </button>
    </div>
  );
}
