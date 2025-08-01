import React, { useState } from "react";
import BookingForm from "./BookingForm";
import BoardingTable from "./BoardingTable";

function App() {
  const [sequence, setSequence] = useState([]);

  const handleBookingSubmit = async (bookings) => {
    try {
      const response = await fetch("http://localhost:8080/api/boarding-sequence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookings),
      });

      const data = await response.json();
      setSequence(data);
    } catch (error) {
      console.error("Error fetching boarding sequence:", error);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Bus Boarding Sequence Generator</h2>
      <BookingForm onSubmit={handleBookingSubmit} />
      <BoardingTable sequence={sequence} />
    </div>
  );
}

export default App;
