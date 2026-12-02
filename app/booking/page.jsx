import PageHero from "@/components/shared/PageHero";
import Image from "next/image";
import BookingClient from "@/components/Booking/BookingClient";

export default async function BookingPage({ searchParams }) {
  const { eventId } = await searchParams;
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Couldnt find events");
  }

  const events = await response.json();

  const reservationsResponse = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/reservations`,
    { cache: "no-store" },
  );

  const reservations = reservationsResponse.ok
    ? await reservationsResponse.json()
    : [];

  return (
    <main>
      <PageHero pageTitle="BOOK TABLE" />
      <BookingClient
        events={events}
        reservations={reservations}
        initialEventId={eventId}
      />
    </main>
  );
}
