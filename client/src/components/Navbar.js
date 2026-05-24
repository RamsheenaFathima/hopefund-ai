import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="navbar">

      <h2 onClick={() => navigate("/")}>FundRaiser</h2>

      <div className="nav-links">
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/create")}>Create</button>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={handleLogout} className="logout">
          Logout
        </button>
      </div>

    </div>
  );
}

export default Navbar;