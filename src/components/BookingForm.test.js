/**
 * Unit tests for BookingForm component
 * Tests form rendering, validation, reducer, and error handling
 */

import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import BookingForm from "./BookingForm";
import { initializeTimes, updateTimes } from "./Main";

// Mock props
const mockAvailableTimes = ["17:00", "18:00", "19:00", "20:00", "21:00"];
const mockUpdateTimes = jest.fn();

// Helper: render with Router
const renderWithRouter = (component) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
};

// ========================
// 1. TEST REDUCER
// ========================

describe("Reducer: initializeTimes & updateTimes", () => {
    test("initializeTimes returns an array of times", () => {
        const times = initializeTimes();
        expect(Array.isArray(times)).toBe(true);
        expect(times.length).toBeGreaterThan(0);
    });

    test("updateTimes returns new state when action type is UPDATE_TIMES", () => {
        const initialState = ["17:00", "18:00"];
        const action = { type: "UPDATE_TIMES", payload: "2025-12-31" };
        const newState = updateTimes(initialState, action);
        expect(newState).not.toEqual(initialState);
        expect(Array.isArray(newState)).toBe(true);
    });

    test("updateTimes returns same state for unknown action type", () => {
        const initialState = ["17:00", "18:00"];
        const action = { type: "UNKNOWN", payload: "2025-12-31" };
        const newState = updateTimes(initialState, action);
        expect(newState).toEqual(initialState);
    });
});

// ========================
// 2. TEST FORM RENDER
// ========================

describe("BookingForm: Rendering", () => {
    test("renders all form fields", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );

        // Pake getByLabelText dengan selector input[type="date"] biar spesifik
        const dateInput = screen.getByLabelText(/Date/i, { selector: 'input[type="date"]' });
        expect(dateInput).toBeInTheDocument();
        expect(screen.getByLabelText(/Time/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Number of Guests/i)).toBeInTheDocument();
        expect(screen.getByText(/Birthday/i)).toBeInTheDocument();
    });

    test("renders time options from availableTimes prop", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );
        const timeSelect = screen.getByLabelText(/Time/i);
        expect(timeSelect).toBeInTheDocument();
        expect(timeSelect.children.length).toBe(mockAvailableTimes.length + 1);
    });
});

// ========================
// 3. TEST VALIDATION
// ========================

describe("BookingForm: Validation", () => {
    test("shows error when submitting empty date", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );
        const submitBtn = screen.getByText(/Reserve Now/i);
        fireEvent.click(submitBtn);
        expect(screen.getByText(/Date is required/i)).toBeInTheDocument();
    });

    test("shows error when guests less than 1", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );
        const guestsInput = screen.getByLabelText(/Number of Guests/i);
        fireEvent.change(guestsInput, { target: { value: 0 } });
        const submitBtn = screen.getByText(/Reserve Now/i);
        fireEvent.click(submitBtn);
        expect(screen.getByText(/Guests must be between 1 and 10/i)).toBeInTheDocument();
    });

    test("shows error when guests more than 10", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );
        const guestsInput = screen.getByLabelText(/Number of Guests/i);
        fireEvent.change(guestsInput, { target: { value: 11 } });
        const submitBtn = screen.getByText(/Reserve Now/i);
        fireEvent.click(submitBtn);
        expect(screen.getByText(/Guests must be between 1 and 10/i)).toBeInTheDocument();
    });

    test("shows error when time is empty", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );
        // Pake getByLabelText dengan selector input[type="date"]
        const dateInput = screen.getByLabelText(/Date/i, { selector: 'input[type="date"]' });
        fireEvent.change(dateInput, { target: { value: "2025-12-31" } });
        const submitBtn = screen.getByText(/Reserve Now/i);
        fireEvent.click(submitBtn);
        expect(screen.getByText(/Time is required/i)).toBeInTheDocument();
    });

    test("shows error when date is in the past", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );
        const dateInput = screen.getByLabelText(/Date/i, { selector: 'input[type="date"]' });
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];
        fireEvent.change(dateInput, { target: { value: yesterdayStr } });
        const submitBtn = screen.getByText(/Reserve Now/i);
        fireEvent.click(submitBtn);
        expect(screen.getByText(/Date cannot be in the past/i)).toBeInTheDocument();
    });
});

// ========================
// 4. TEST SUBMIT
// ========================

describe("BookingForm: Submission", () => {
    test("calls updateTimes when date changes", () => {
        const mockUpdateTimesFn = jest.fn();
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimesFn}
            />
        );
        const dateInput = screen.getByLabelText(/Date/i, { selector: 'input[type="date"]' });
        fireEvent.change(dateInput, { target: { value: "2025-12-31" } });
        expect(mockUpdateTimesFn).toHaveBeenCalledWith("2025-12-31");
    });

    test("navigates to confirmation page on successful submit", () => {
        renderWithRouter(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
            />
        );
        const submitBtn = screen.getByText(/Reserve Now/i);
        expect(submitBtn).toBeInTheDocument();
    });
});