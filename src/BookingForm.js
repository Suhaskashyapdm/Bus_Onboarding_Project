import React, { useState } from "react";

function BookingForm({ onSubmit }) {
  const [bookingList, setBookingList] = useState([{ bookingId: "", seats: "" }]);

  const handleChange = (index, field, value) => {
    const updated = [...bookingList];
    updated[index][field] = value;
    setBookingList(updated);
  };

  const handleAdd = () => {
    setBookingList([...bookingList, { bookingId: "", seats: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formatted = bookingList.map((b) => ({
      bookingId: parseInt(b.bookingId),
      seats: b.seats.split(",").map((s) => s.trim()),
    }));
    onSubmit(formatted);
  };

  return (
    <form onSubmit={handleSubmit}>
      {bookingList.map((booking, i) => (
        <div key={i} style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="Booking ID"
            value={booking.bookingId}
            onChange={(e) => handleChange(i, "bookingId", e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Seats (e.g., A1,B1)"
            value={booking.seats}
            onChange={(e) => handleChange(i, "seats", e.target.value)}
            required
            style={{ marginLeft: "1rem" }}
          />
        </div>
      ))}
      <button type="button" onClick={handleAdd}>Add Booking</button>
      <button type="submit" style={{ marginLeft: "1rem" }}>Submit</button>
    </form>
  );
}

export default BookingForm;
