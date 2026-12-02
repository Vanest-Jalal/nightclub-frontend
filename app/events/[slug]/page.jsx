import Link from "next/link";
import { GoArrowLeft } from "react-icons/go";
import PageHero from "@/components/shared/PageHero";
import EventDetail from "@/components/shared/event-detail/EventDetail";
import CommentList from "@/components/shared/event-detail/CommentList";
import CommentForm from "@/components/shared/event-detail/CommentForm";
import { Suspense } from "react";

const EventDetailPage = ({ params }) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FetchEvent params={params} />
    </Suspense>
  );
};

async function FetchEvent({ params }) {
  const { slug } = await params;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events/${slug}`,
  );

  const event = await response.json();
  return (
    <main>
      <PageHero pageTitle={event.title} />

      <div className="h-12 bg-[url('/assets/bg/pattern_small.jpg')] flex items-center lg:h-26">
        <Link
          href="/events"
          className="ml-6 text-sm flex items-center gap-1 hover:text-pink-500! transition-colors duration-300 lg:ml-32"
        >
          <GoArrowLeft size={16} />
          BACK TO EVENTS
        </Link>
      </div>

      <EventDetail event={event} />
      <CommentList eventId={event.id} />
      <CommentForm />
    </main>
  );
}

export default EventDetailPage;
