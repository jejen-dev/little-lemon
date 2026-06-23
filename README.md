# Little Lemon Booking App 

[LIVE DEMO](https://little-lemon-rho-pied.vercel.app/)

A simple reservation form built with React for Little Lemon restaurant. This project demonstrates front-end development skills including form handling, validation, API integration, routing, and unit testing.

## ✨ Features
- 📅 Date, time, guest count, and occasion selection
- ✅ Form validation with real-time error messages
- 🕒 Dynamic time slot fetching from mock API
- 📱 Fully responsive and mobile-friendly design
- 🧭 Confirmation page after successful booking
- ♿ Accessibility support (ARIA labels, roles, semantic HTML)
- 🧪 Unit tests for form validation and rendering
- 🧹 Clean code with comments

## 🚀 Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/jejen-dev/little-lemon.git
   cd little-lemon
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the app in development mode:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 🧪 Running Tests
```bash
npm test
```

## 📁 Project Structure
```
src/
├── api.js                      # Mock API for fetching times & submitting
├── App.js                      # Main component with routing
├── App.css                     # Global styles
├── index.js                    # React entry point
├── index.css                   # Base styles
└── components/
    ├── BookingForm.js          # Main reservation form component
    ├── BookingForm.css         # Form-specific styles
    ├── BookingForm.test.js     # Unit tests for the form
    └── ConfirmedBooking.js     # Confirmation page after submission
```

## 🛠️ Technologies Used
- React 19
- React Router v6
- CSS3 (Flexbox, Grid, responsive design)
- React Testing Library

## 📬 Contact
- **Author:** [Jejen](https://jejen.vercel.app/)
- **GitHub:** [github.com/jejen-dev](https://github.com/jejen-dev)
