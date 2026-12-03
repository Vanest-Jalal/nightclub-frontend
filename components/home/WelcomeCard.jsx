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
    <div className="lg:relative group overflow-hidden">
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
        <div className="absolute top-0 left-0 w-20 h-20 bg-(--color-pink-500) [clip-path:polygon(0_0,_100%_0,_0_100%)]"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-(--color-pink-500) [clip-path:polygon(100%_0,100%_100%,0_100%)]"></div>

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
        <p className="translate-x-8 group-hover:translate-x-0 transition-transform duration-1500 ease-in-out">
          {description}
        </p>
      </div>
    </div>
  );
}
