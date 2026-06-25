import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Main from "./components/Main";
import ConfirmedBooking from "./components/ConfirmedBooking";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/confirmed" element={<ConfirmedBooking />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;