"use client";
import { useState } from "react";
import BookingForm from "./BookingForm";
import TableMap from "./TableMap";

const BookingClient = ({ events }) => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState("");

  return (
    <>
      <TableMap
        setSelectedTable={setSelectedTable}
        selectedTable={selectedTable}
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
