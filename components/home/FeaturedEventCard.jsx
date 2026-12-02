import Image from "next/image";
import Link from "next/link";

/* Eventkort */
export default function FeaturedEventCard({ event }) {
  /* Dato og tidspunkt */
  const date = new Date(event.date);
  const formattedDate = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  const formattedTime = date.toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <article className="grid group lg:flex-1">
      <div className="contents lg:block lg:relative">
        {/* Eventbillede */}
        <Image
          src={`${process.env.NEXT_PUBLIC_API_URL}${event.asset.url}`}
          alt={event.asset.alt}
          width={event.asset.width}
          height={event.asset.height}
        />

        <div className="order-2 lg:absolute lg:inset-0 lg:bg-(--color-black)/70 lg:opacity-0 lg:group-hover:opacity-100 lg:transition-opacity lg:duration-300">
          {/* Titel og beskrivelse */}
          <div className="lg:absolute lg:bottom-0 lg:w-full lg:p-4">
            <h3 className="text-(length:--font-size-h2) font-(--font-weight-medium) mt-4">
              {event.title}
            </h3>
            <p className="mt-2">{event.excerpt}</p>
          </div>

          {/* Bookingknap */}
          <Link
            href={`/booking?eventId=${event.id}`}
            className="inline-block bg-(--color-pink-500) text-(--color-white) px-6 py-3 mt-4 lg:block lg:w-fit lg:mx-auto lg:mt-24"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Eventinformation */}
      <div className="order-1 lg:order-none bg-(--color-pink-500) flex justify-between px-4 py-2 text-(length:--font-size-event-meta)">
        <span>{formattedDate}</span>
        <span>{formattedTime}</span>
        <span>{event.location}</span>
      </div>
    </article>
  );
}
