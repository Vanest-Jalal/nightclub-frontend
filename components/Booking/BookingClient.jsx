"use client";
import { useState } from "react";
import BookingForm from "./BookingForm";
import TableMap from "./TableMap";

const BookingClient = ({ events, reservations }) => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState("");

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
        setSelectedEvent={setSelectedEvent}
      />
    </>
  );
};

export default BookingClient;
