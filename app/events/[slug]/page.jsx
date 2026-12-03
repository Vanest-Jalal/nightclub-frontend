import Loading from "@/components/shared/Loading";
import Link from "next/link";
import { GoArrowLeft } from "react-icons/go";
import PageHero from "@/components/shared/PageHero";
import EventDetail from "@/components/shared/event-detail/EventDetail";
import CommentList from "@/components/shared/event-detail/CommentList";
import CommentForm from "@/components/shared/event-detail/CommentForm";
import { Suspense } from "react";

const EventDetailPage = ({ params }) => {
  return (
     <Suspense fallback={<Loading />}>
      <FetchEvent params={params} />
    </Suspense>
  );
};

async function FetchEvent({ params }) {
  const { slug } = await params;
  let event;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/events/${slug}`,
    );

    if (!response.ok) {
      throw new Error("Could not get event");
    }

    event = await response.json();
  } catch (error) {
    return <p>Could not load the event</p>;
  }

  return (
    <main className="bg-[url('/assets/bg/pattern_bg.jpg')]">
      <PageHero pageTitle="Event Detail" />

      <div className="h-12 flex items-center lg:h-20 lg:px-[12.5%]">
        <Link
          href="/events"
          className="ml-6 text-sm flex items-center gap-1 hover:text-pink-500! transition-colors duration-300 lg:ml-0"
        >
          <GoArrowLeft size={16} />
          BACK TO EVENTS
        </Link>
      </div>

      <EventDetail event={event} />
      <CommentList eventId={event.id} />
      <CommentForm eventId={event.id} />
    </main>
  );
}

export default EventDetailPage;
