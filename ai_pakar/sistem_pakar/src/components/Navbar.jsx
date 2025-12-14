import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="w-full bg-[#5e60ce] shadow p-4 flex justify-between items-center">
      <h1 className="text-xl text-white font-bold">Sistem Pakar</h1>

      <div className="text-white flex gap-4">
        <Link to="/" className="!text-white hover:!text-white">Home</Link>
        <Link to="/konsultasi" className="!text-white hover:!text-white">Identitas</Link>
        <Link to="/identitas" className="!text-white hover:!text-white">Konsultasi</Link>
        <Link to="/hasil" className="!text-white hover:!text-white">Hasil</Link>
        <Link to="/login" className="!text-white hover:!text-white">Login</Link>
      </div>
    </div>
  );
}

export default Navbar