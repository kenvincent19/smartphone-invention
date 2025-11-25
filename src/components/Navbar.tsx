import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#111",
        padding: "15px 30px",
        display: "flex",
        gap: "30px",
        fontSize: "18px",
        fontWeight: 500,
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
      <Link to="/inventor" style={{ color: "white", textDecoration: "none" }}>Inventor</Link>
      <Link to="/importance" style={{ color: "white", textDecoration: "none" }}>Importance</Link>
    </nav>
  );
}
