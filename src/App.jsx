import { useState } from "react";
import "./App.css";

function App() {
  const [seats, setSeats] = useState(
    Array.from({ length: 35 }, (_, i) => ({
      id: i + 1,
      booked: false,
    }))
  );

  const [selected, setSelected] = useState([]);

  const pricePerSeat = 100;

  // Select seat
  const toggleSeat = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((s) => s !== id)
        : [...prev, id]
    );
  };

  // Book selected seats
  const bookSeats = () => {
    setSeats((prev) =>
      prev.map((seat) =>
        selected.includes(seat.id)
          ? { ...seat, booked: true }
          : seat
      )
    );
    setSelected([]);
  };

  // Price calculation
  const totalPrice = selected.length * pricePerSeat;

  return (
    <div className="app">
      <h1 >🎟 Seat Booking</h1>

      <h3>Selected Seats: {selected.join(", ") || "None"}</h3>
      <h2>Total Price: ₹{totalPrice}</h2>

      <div className="grid">
        {seats.map((seat) => (
          <button
            key={seat.id}
            disabled={seat.booked}
            onClick={() => toggleSeat(seat.id)}
            className={
              seat.booked
                ? "booked"
                : selected.includes(seat.id)
                ? "selected"
                : "available"
            }
          >
            {seat.booked ? "Booked" : `Seat ${seat.id}`}
          </button>
        ))}
      </div>

      <br />
      <button onClick={bookSeats} disabled={selected.length === 0}>
        Book Selected
      </button>
    </div>
  );
}

export default App;


