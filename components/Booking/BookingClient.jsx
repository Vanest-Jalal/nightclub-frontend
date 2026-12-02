"use client";
import { useState } from "react";
import BookingForm from "./BookingForm";
import TableMap from "./TableMap";

const BookingClient = ({ events, reservations }) => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState("");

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
