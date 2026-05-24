import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [myCampaigns, setMyCampaigns] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyCampaigns();
  }, []);

  const fetchMyCampaigns = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/campaign/my", {
        headers: {
          authorization: token
        }
      });

      setMyCampaigns(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container">

      <h2 className="title">My Dashboard</h2>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={handleLogout} style={{ background: "red" }}>
          Logout
        </button>
      </div>

      {myCampaigns.length === 0 ? (
        <p style={{ textAlign: "center" }}>No campaigns created yet</p>
      ) : (
        myCampaigns.map((c) => (
          <div className="card" key={c._id}>
            <h3>{c.title}</h3>
            <p>{c.description}</p>

            <p>
              Goal: ₹{c.goalAmount} <br />
              Raised: ₹{c.raisedAmount}
            </p>
          </div>
        ))
      )}

    </div>
  );
}

export default Dashboard;