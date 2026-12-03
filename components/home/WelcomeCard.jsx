import Image from "next/image";

/* Genbrugeligt Welcome-kort*/
export default function WelcomeCard({
  title,
  description,
  imageSrc,
  imageAlt,
  width,
  height,
  iconSrc,
}) {
  return (
    <div className="lg:relative group">
      {/* Kortets billede */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={width}
        height={height}
        className="w-full"
      />
      {/* Hover overlay */}
      <div className="hidden lg:flex lg:flex-col lg:items-center lg:justify-center px-6 gap-4 lg:text-center lg:absolute lg:inset-0 transition-opacity lg:group-hover:opacity-100 opacity-0 duration-300 bg-(--color-black)">
        {/* Ikon */}
        <Image
          src={iconSrc}
          alt=""
          width={32}
          height={32}
          className="border border-(--color-pink-500) w-20 h-20 rounded-sm p-5"
        />

        {/* Overskrift og beskrivelse*/}
        <h3 className="text-(length:--font-size-h2)">
          {title}
        </h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
