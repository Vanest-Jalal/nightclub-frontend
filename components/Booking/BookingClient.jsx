"use client";
import { useState } from "react";
import BookingForm from "./BookingForm";
import TableMap from "./TableMap";

const BookingClient = ({ events, reservations, initialEventId }) => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(() => {
    const validEvent = events.some(
      (event) => String(event.id) === String(initialEventId),
    );

    return validEvent ? String(initialEventId) : "";
  });

  function handleEventChange(eventId) {
    setSelectedEvent(eventId);
    setSelectedTable(null);
  }

  const bookedTables = reservations
    .filter((reservation) => reservation.eventId === Number(selectedEvent))
    .map((reservation) => Number(reservation.table));

  return (
    <div className="px-4 md:px-8 pb-12">
      <TableMap
        setSelectedTable={setSelectedTable}
        selectedTable={selectedTable}
        bookedTables={bookedTables}
      />
      <div className="mt-8 mb-8">
        <h2 className="text-2xl font-bold mb-4 px-3">BOOK A TABLE</h2>
        <BookingForm
          selectedTable={selectedTable}
          events={events}
          selectedEvent={selectedEvent}
          setSelectedEvent={handleEventChange}
          setSelectedTable={setSelectedTable}
        />
      </div>
    </div>
  );
};

export default BookingClient;
