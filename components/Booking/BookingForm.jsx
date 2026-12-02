import { useRouter } from "next/navigation";
import { createReservation } from "@/app/booking/actions";
import { z } from "zod";
import { toast } from "sonner";

const reservationSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  guests: z.coerce.number().int().min(1, "Please enter at least 1 guest"),
  phone: z.string().trim().min(6, "Please enter a valid phone number"),
  table: z.coerce.number().int().min(1, "Please select a table"),
  date: z.string().min(1, "Please select an event"),
  eventId: z.number().int().positive(),
});

const BookingForm = ({
  selectedTable,
  setSelectedTable,
  events,
  selectedEvent,
  setSelectedEvent,
}) => {
  const event = events.find((event) => event.id === Number(selectedEvent));
  const router = useRouter();
  async function handleSubmit(e) {
    e.preventDefault();

    if (!event) {
      toast.error("Please select an event");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const reservation = {
      name: formData.get("name"),
      email: formData.get("email"),
      guests: formData.get("guests"),
      phone: formData.get("phone"),
      table: formData.get("table"),
      date: event?.date,
      eventId: event?.id,
    };

    const result = reservationSchema.safeParse(reservation);

    console.log(result);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    try {
      const response = await createReservation(result.data);

      if (response.success) {
        toast.success(response.message);
        setSelectedTable(null);
        router.refresh();
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-5 px-3"
    >
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className=" border p-3  placeholder:text-white"
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        className="border p-3 placeholder:text-white"
      />
      <select
        id="eventDate"
        name="eventDate"
        required
        className="border p-3  placeholder:text-white"
        value={selectedEvent}
        onChange={(e) => setSelectedEvent(e.target.value)}
      >
        <option value="">Pick a date</option>
        {events.map((event) => (
          <option key={event.id} value={event.id}>
            {event.title} -{" "}
            {new Date(event.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              timeZone: "Europe/Copenhagen",
            })}
            {" · "}
            {new Date(event.date).toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Europe/Copenhagen",
            })}
          </option>
        ))}
      </select>

      <input
        type="number"
        name="guests"
        placeholder="Number of Guests"
        min="1"
        required
        className="border p-3  placeholder:text-white"
      />

      <input
        value={selectedTable ?? ""}
        type="number"
        name="table"
        placeholder="Table Number"
        required
        readOnly
        className="border p-3 placeholder:text-white"
      />

      <input
        type="tel"
        name="phone"
        placeholder="Your Contact Number"
        required
        className="border p-3  placeholder:text-white"
      />

      <textarea
        type="text"
        name="your-comment"
        placeholder="Your Comment"
        className="border p-3 min-h-40 placeholder:text-white md:col-span-2"
      />

      <button
        type="submit"
        className="justify-self-end border-y my-2 md:col-span-2"
      >
        RESERVE
      </button>
    </form>
  );
};

export default BookingForm;
