/**
 * Main App Component
 * Sets up routing for the Little Lemon booking application
 * Uses React Router for navigation between BookingForm and ConfirmedBooking pages
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home page - displays the reservation form */}
          <Route path="/" element={<BookingForm />} />
          {/* Confirmation page - shown after successful booking */}
          <Route path="/confirmed" element={<ConfirmedBooking />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;