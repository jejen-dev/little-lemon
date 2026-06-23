/**
 * BookingForm Component
 * Handles table reservation form with:
 * - Date, Time, Guest count, and Occasion inputs
 * - Form validation with error messages
 * - Integration with mock API (fetchAPI / submitAPI)
 * - Navigation to confirmation page on successful submission
 */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAPI, submitAPI } from "../api";
import "./BookingForm.css";

const BookingForm = () => {
    const navigate = useNavigate();

    // State for form data
    const [formData, setFormData] = useState({
        date: "",
        time: "",
        guests: 1,
        occasion: "Birthday",
    });

    // State for available time slots and validation errors
    const [availableTimes, setAvailableTimes] = useState([]);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    // Fetch available times when date changes
    useEffect(() => {
        if (formData.date) {
            const times = fetchAPI(new Date(formData.date));
            setAvailableTimes(times);
            setFormData((prev) => ({ ...prev, time: "" })); // Reset time selection
        }
    }, [formData.date]);

    // Validate form fields
    const validate = () => {
        const newErrors = {};
        if (!formData.date) newErrors.date = "Date is required.";
        if (!formData.time) newErrors.time = "Time is required.";
        if (formData.guests < 1 || formData.guests > 10) {
            newErrors.guests = "Guests must be between 1 and 10.";
        }
        return newErrors;
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSubmitted(false);
        } else {
            const success = submitAPI(formData);
            if (success) {
                setErrors({});
                setSubmitted(true);
                navigate("/confirmed", { state: formData }); // Navigate to confirmation page
            } else {
                alert("Submission failed. Please try again.");
            }
        }
    };

    return (
        <section className="booking-section" aria-label="Reservation Form">
            <form onSubmit={handleSubmit} className="booking-form" noValidate>
                <h2>Reserve a Table</h2>

                {/* Date Input */}
                <div className="form-group">
                    <label htmlFor="date">Date</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        aria-describedby="date-error"
                        className={errors.date ? "error" : ""}
                    />
                    {errors.date && (
                        <span id="date-error" className="error-text" role="alert">
                            {errors.date}
                        </span>
                    )}
                </div>

                {/* Time Select */}
                <div className="form-group">
                    <label htmlFor="time">Time</label>
                    <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        aria-describedby="time-error"
                        className={errors.time ? "error" : ""}
                    >
                        <option value="">Select time</option>
                        {availableTimes.map((time) => (
                            <option key={time} value={time}>
                                {time}
                            </option>
                        ))}
                    </select>
                    {errors.time && (
                        <span id="time-error" className="error-text" role="alert">
                            {errors.time}
                        </span>
                    )}
                </div>

                {/* Guests Input */}
                <div className="form-group">
                    <label htmlFor="guests">Number of Guests</label>
                    <input
                        type="number"
                        id="guests"
                        name="guests"
                        min="1"
                        max="10"
                        value={formData.guests}
                        onChange={handleChange}
                        aria-describedby="guests-error"
                        className={errors.guests ? "error" : ""}
                    />
                    {errors.guests && (
                        <span id="guests-error" className="error-text" role="alert">
                            {errors.guests}
                        </span>
                    )}
                </div>

                {/* Occasion Select */}
                <div className="form-group">
                    <label htmlFor="occasion">Occasion</label>
                    <select
                        id="occasion"
                        name="occasion"
                        value={formData.occasion}
                        onChange={handleChange}
                    >
                        <option value="Birthday">Birthday</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Date">Date</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* Submit Button */}
                <button type="submit" className="submit-btn">
                    Reserve Now
                </button>

                {/* Success Message */}
                {submitted && (
                    <div className="success-message" role="status">
                        ✅ Booking confirmed for {formData.guests} guest(s) on {formData.date} at {formData.time}.
                    </div>
                )}
            </form>
        </section>
    );
};

export default BookingForm;