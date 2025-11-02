import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Results from "./Results.jsx";
import ThankYou from "./ThankYou";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Results />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
