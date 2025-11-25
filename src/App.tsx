import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Inventor from "./components/Inventor";
import Importance from "./components/Importance";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventor" element={<Inventor />} />
          <Route path="/importance" element={<Importance />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
