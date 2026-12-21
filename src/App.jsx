import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Bmi from "./pages/Bmi";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bmi" element={<Bmi />} />
    </Routes>
  );
}

export default App;
