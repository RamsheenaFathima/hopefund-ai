import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./CampaignList.css";

function CampaignList() {

  const [campaigns, setCampaigns] = useState([]);
  const [amounts, setAmounts] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const res = await API.get("/campaign/all");
      setCampaigns(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 💳 RAZORPAY PAYMENT
  const handlePayment = async (amount, campaignId) => {
    try {
      if (!amount) {
        alert("Enter amount");
        return;
      }

      const orderRes = await API.post("/payment/order", {
        amount: Number(amount)
      });

      const options = {
        key: "YOUR_KEY_ID", // 🔴 replace this
        amount: orderRes.data.amount,
        currency: "INR",
        name: "FundRaiser",
        description: "Donation Payment",

        handler: async function () {
          alert("Payment Successful");

          // Save donation after payment
          await API.post(
            `/donation/${campaignId}`,
            { amount },
            {
              headers: {
                authorization: localStorage.getItem("token")
              }
            }
          );

          fetchCampaigns();
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.log(err);
      alert("Payment Failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container">

      {/* NAVBAR */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>

        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/create")}>Create</button>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/donations")}>My Donations</button>
        <button onClick={() => navigate("/profile")}>My Profile</button>
        <button onClick={() => navigate("/admin")} style={{ background: "black", color: "white" }}>
          Admin
        </button>
        <button onClick={handleLogout} style={{ background: "brown", color: "white" }}>
          Logout
        </button>

      </div>

      <h2 className="title">All Campaigns</h2>

      {campaigns.map((c) => (
        <div className="card" key={c._id}>

          <h3>{c.title}</h3>
          <p>{c.description}</p>

          <p>
            Goal: ₹{c.goalAmount} <br />
            Raised: ₹{c.raisedAmount}
          </p>

          {/* Progress */}
          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${c.progress}%` }}
            ></div>
          </div>

          <p>{c.progress}% funded</p>

          {/* Amount input */}
          <input
            type="number"
            placeholder="Enter amount"
            value={amounts[c._id] || ""}
            onChange={(e) =>
              setAmounts({
                ...amounts,
                [c._id]: e.target.value
              })
            }
          />

          {/* 💳 PAY BUTTON */}
          <button onClick={() => handlePayment(amounts[c._id], c._id)}>
            Donate with Razorpay
          </button>

        </div>
      ))}

    </div>
  );
}

export default CampaignList;