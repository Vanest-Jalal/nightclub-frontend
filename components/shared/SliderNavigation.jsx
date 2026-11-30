import Image from "next/image";

export default function SliderNavigation({
  onPrevious,
  onNext,
}) {
  return (
    <div className="flex justify-center gap-4 mt-8">
      <button
        type="button"
        aria-label="Previous slide"
        className="border border-(--color-white) p-3"
        onClick={onPrevious}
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
        aria-label="Next slide"
        className="border border-(--color-white) p-3"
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
