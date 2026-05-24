import { useEffect, useState } from "react";
import API from "../api/axios";

function DonationHistory() {

  const [donations, setDonations] = useState([]);

  useEffect(() => {
    getDonations();
  }, []);

  const getDonations = async () => {
    try {
      const res = await API.get("/donation/my", {
        headers: {
          authorization: localStorage.getItem("token")
        }
      });

      setDonations(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">

      <h2 className="title">My Donations</h2>

      {donations.length === 0 ? (
        <p>No donations yet</p>
      ) : (
        donations.map((d) => (
          <div className="card" key={d._id}>

            <h3>{d.campaignId?.title}</h3>

            <p>Amount: ₹{d.amount}</p>

            <p>
              Date: {new Date(d.date).toLocaleDateString()}
            </p>

          </div>
        ))
      )}

    </div>
  );
}

export default DonationHistory;