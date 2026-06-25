import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./ConfirmedBooking.css";

const ConfirmedBooking = () => {
    const location = useLocation();
    const { state } = location;

    return (
        <section className="confirmed-section">
            <h2>✅ Booking Confirmed!</h2>
            <p>Thank you for reserving a table at Little Lemon.</p>
            {state && (
                <div className="summary">
                    <p><strong>Date:</strong> {state.date}</p>
                    <p><strong>Time:</strong> {state.time}</p>
                    <p><strong>Guests:</strong> {state.guests}</p>
                    <p><strong>Occasion:</strong> {state.occasion}</p>
                </div>
            )}
            <Link to="/" className="home-link">← Back to Home</Link>
        </section>
    );
};

export default ConfirmedBooking;