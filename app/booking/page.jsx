import Image from "next/image";
import BookingClient from "@/components/Booking/BookingClient";

export default async function BookingPage() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Couldnt find events");
  }

  const events = await response.json();
  console.log(events[0]);
  return (
    <main>
      <h1 className="my-3 ml-5">BOOK TABLE</h1>
      <BookingClient events={events} />
    </main>
  );
}
