/**
 * Mock API for Little Lemon restaurant
 * Simulates fetching available reservation times and submitting bookings
 */

// Fetch available times based on selected date
export const fetchAPI = (date) => {
    // Basic time slots available every day
    const times = ["17:00", "18:00", "19:00", "20:00", "21:00"];
    return times;
};

// Submit reservation data to the server
export const submitAPI = (formData) => {
    console.log("Submitting reservation:", formData);
    return true; // Simulate successful submission
};