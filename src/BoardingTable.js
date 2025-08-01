import React from "react";

function BoardingTable({ sequence }) {
  if (sequence.length === 0) return null;

  return (
    <div style={{ marginTop: "2rem" }}>
      <h3> Boarding Sequence</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Seq</th>
            <th>Booking ID</th>
          </tr>
        </thead>
        <tbody>
          {sequence.map((item) => (
            <tr key={item.seq}>
              <td>{item.seq}</td>
              <td>{item.bookingId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BoardingTable;
