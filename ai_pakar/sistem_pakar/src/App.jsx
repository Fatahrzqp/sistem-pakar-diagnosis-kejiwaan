import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Konsultasi from "./pages/KonsultasiStep";
import Identitas from "./pages/Identitas";
import Hasil from "./pages/Hasil";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/konsultasi" element={<Konsultasi />} />
          <Route path="/identitas" element={<Identitas />} />
          <Route path="/hasil" element={<Hasil />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

        <Footer />

      </BrowserRouter>
    </>
  );
}
