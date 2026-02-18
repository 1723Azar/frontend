import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#111",
      padding: "15px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>

      <h3 style={{color:"white"}}>Blue Dot</h3>

      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/services" style={linkStyle}>Services</Link>
      </div>

    </nav>
  );
}

const linkStyle = {
  color: "#ccc",
  marginLeft: "20px",
  textDecoration: "none"
};

export default Navbar;
