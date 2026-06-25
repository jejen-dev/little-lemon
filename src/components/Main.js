import React, { useReducer } from "react";
import { fetchAPI } from "../api";
import BookingForm from "./BookingForm";

export const initializeTimes = () => {
    const today = new Date();
    return fetchAPI(today);
};

export const updateTimes = (state, action) => {
    switch (action.type) {
        case "UPDATE_TIMES":
            return fetchAPI(new Date(action.payload));
        default:
            return state;
    }
};

const Main = () => {
    const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());

    const updateTimesHandler = (date) => {
        dispatch({ type: "UPDATE_TIMES", payload: date });
    };

    return (
        <main>
            <BookingForm availableTimes={availableTimes} updateTimes={updateTimesHandler} />
        </main>
    );
};

export default Main;