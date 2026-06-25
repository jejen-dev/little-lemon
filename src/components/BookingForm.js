import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitAPI } from "../api";
import "./BookingForm.css";

const BookingForm = ({ availableTimes, updateTimes }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        date: "",
        time: "",
        guests: 1,
        occasion: "Birthday",
    });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.date) newErrors.date = "Date is required.";
        if (!formData.time) newErrors.time = "Time is required.";
        if (formData.guests < 1 || formData.guests > 10) {
            newErrors.guests = "Guests must be between 1 and 10.";
        }
        const today = new Date().toISOString().split("T")[0];
        if (formData.date && formData.date < today) {
            newErrors.date = "Date cannot be in the past.";
        }
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleDateChange = (e) => {
        const date = e.target.value;
        setFormData((prev) => ({ ...prev, date, time: "" }));
        updateTimes(date);
    };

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
                navigate("/confirmed", { state: formData });
            } else {
                alert("Submission failed. Please try again.");
            }
        }
    };

    return (
        <section className="booking-section" aria-label="Reservation Form">
            <form onSubmit={handleSubmit} className="booking-form" noValidate>
                <h2>Reserve a Table</h2>

                <div className="form-group">
                    <label htmlFor="date">Date</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleDateChange}
                        aria-describedby="date-error"
                        className={errors.date ? "error" : ""}
                        min={new Date().toISOString().split("T")[0]}
                    />
                    {errors.date && (
                        <span id="date-error" className="error-text" role="alert">
                            {errors.date}
                        </span>
                    )}
                </div>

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
                            <option key={time} value={time}>{time}</option>
                        ))}
                    </select>
                    {errors.time && (
                        <span id="time-error" className="error-text" role="alert">
                            {errors.time}
                        </span>
                    )}
                </div>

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

                <div className="form-group">
                    <label>Occasion</label>
                    <div className="radio-group">
                        {["Birthday", "Anniversary", "Date", "Other"].map((occ) => (
                            <label key={occ} className="radio-label">
                                <input
                                    type="radio"
                                    name="occasion"
                                    value={occ}
                                    checked={formData.occasion === occ}
                                    onChange={handleChange}
                                />
                                {occ}
                            </label>
                        ))}
                    </div>
                </div>

                <button type="submit" className="submit-btn">Reserve Now</button>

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