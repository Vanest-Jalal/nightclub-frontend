/* Sliderindikatorer */
export default function SliderIndicators({
  items,
  activeIndex,
  setActiveIndex,
}) {
  return (
    <div className="flex justify-center gap-3 mt-6">
      {items.map((item, index) => (
        <button
          type="button"
          key={item.id}
          aria-label={item.title || item.name}
          onClick={() => setActiveIndex(index)}
          className={`w-3 h-3
            ${
              index === activeIndex
                ? "bg-(--color-pink-500)"
                : "bg-(--color-white)"
            }`}
        ></button>
      ))}
    </div>
  );
}
