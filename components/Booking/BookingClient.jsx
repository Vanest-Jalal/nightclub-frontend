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
    <>
      <TableMap
        setSelectedTable={setSelectedTable}
        selectedTable={selectedTable}
        bookedTables={bookedTables}
      />

      <BookingForm
        selectedTable={selectedTable}
        events={events}
        selectedEvent={selectedEvent}
        setSelectedEvent={handleEventChange}
        setSelectedTable={setSelectedTable}
      />
    </>
  );
};

export default BookingClient;
