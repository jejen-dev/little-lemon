/**
 * Unit tests for BookingForm component
 * Tests form rendering, validation, and error handling
 */

import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import BookingForm from "./BookingForm";

// Helper to wrap component with Router for testing
const renderWithRouter = (component) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
};

test("renders all form fields", () => {
    renderWithRouter(<BookingForm />);
    expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of Guests/i)).toBeInTheDocument();
});

test("shows error when submitting empty date", () => {
    renderWithRouter(<BookingForm />);
    const submitBtn = screen.getByText(/Reserve Now/i);
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Date is required/i)).toBeInTheDocument();
});

test("shows error when guests less than 1", () => {
    renderWithRouter(<BookingForm />);
    const guestsInput = screen.getByLabelText(/Number of Guests/i);
    fireEvent.change(guestsInput, { target: { value: 0 } });
    const submitBtn = screen.getByText(/Reserve Now/i);
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Guests must be between 1 and 10/i)).toBeInTheDocument();
});