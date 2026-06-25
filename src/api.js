export const fetchAPI = (date) => {
    const day = date.getDay();
    if (day === 0 || day === 6) {
        return ["16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
    }
    return ["17:00", "18:00", "19:00", "20:00", "21:00"];
};

export const submitAPI = (formData) => {
    console.log("Submitting:", formData);
    return true;
};