import Image from "next/image";
import Link from "next/link";
import Header from "../components/shared/Header";
import WelcomeSection from "../components/home/WelcomeSection";
import FeaturedEvents from "../components/home/FeaturedEvents";
import Gallery from "../components/home/Gallery";
import MusicPlayer from "../components/home/MusicPlayer";
import LatestVideo from "../components/home/LatestVideo";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";

/* Forside */
export default async function Home() {
  /* Events */
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Kunne ikke hente events");
  }

  const events = await response.json();
  const featuredEvents = events.filter(
    (event) => event.isFeatured === true,
  );

  /* Galleri */
  const galleryResponse = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/gallery`,
    {
      cache: "no-store",
    },
  );

  if (!galleryResponse.ok) {
    throw new Error("Kunne ikke hente galleri");
  }

  const gallery = await galleryResponse.json();

  /* Testimonials */
  const testimonialsResponse = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/testimonials`,
    {
      cache: "no-store",
    },
  );

  if (!testimonialsResponse.ok) {
    throw new Error("Kunne ikke hente testimonials");
  }

  const testimonials = await testimonialsResponse.json();

  /* Tilfældigt hero-billede ved hver sideindlæsning*/
  const heroImages = [
    "/assets/bg/header_bg_1.jpg",
    "/assets/bg/header_bg_2.jpg",
  ];
  const randomIndex = Math.floor(
    Math.random() * heroImages.length,
  );

  const heroImage = heroImages[randomIndex];

  return (
    <main>
      {/* Hero */}
      <section
        className="relative h-screen bg-cover bg-center flex flex-col items-center justify-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-(--color-black)/60"></div>
        <Image
          src="/assets/icon/Logo.svg"
          alt="Logo"
          width={394}
          height={50}
          className="z-10"
        />
        <p className="uppercase z-10 text-[0.8125rem] text-(--color-white) tracking-(--letter-spacing-hero-tagline) lg:text-(length:--font-size-hero-tagline) mt-4">
          Have A Good Time
        </p>
        <Image
          src="/assets/bottom_line2.png"
          alt=""
          width={345}
          height={28}
          className="z-10 my-4"
        />
        <div className="flex z-10 gap-4">
          <Link
            href="/events"
            className="uppercase border px-3 py-2"
          >
            View Events
          </Link>
          <Link
            href="/booking"
            className="uppercase border px-3 py-2 bg-[image:var(--gradient-hero)] bg-size-[200%_100%] bg-left hover:bg-right transition-[background-position] duration-500"
          >
            Book Table
          </Link>
        </div>
      </section>

      {/* Forsidens komponenter */}
      <Header />
      <WelcomeSection />
      <FeaturedEvents featuredEvents={featuredEvents} />
      <Gallery gallery={gallery} />
      <MusicPlayer />
      <LatestVideo />
      <Testimonials testimonials={testimonials} />
      <Newsletter />
    </main>
  );
}
