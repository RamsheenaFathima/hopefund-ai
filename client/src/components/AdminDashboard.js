import { useEffect, useState } from "react";
import API from "../api/axios";

function AdminDashboard() {

  const [users, setUsers] = useState([]);
  const [campaigns, setCampaigns] = useState([]);

  const email = "admin@gmail.com"; // simple admin check

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {

      const userRes = await API.get("/admin/users", {
        headers: { email }
      });

      const campRes = await API.get("/admin/campaigns", {
        headers: { email }
      });

      setUsers(userRes.data);
      setCampaigns(campRes.data);

    } catch (err) {
      console.log(err);
    }
  };

  const deleteCampaign = async (id) => {
    try {
      await API.delete(`/admin/campaign/${id}`, {
        headers: { email }
      });

      alert("Deleted");
      fetchData();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">

      <h2 className="title">Admin Dashboard</h2>

      <div className="card">
        <h3>Users</h3>
        {users.map(u => (
          <p key={u._id}>{u.name} - {u.email}</p>
        ))}
      </div>

      <div className="card">
        <h3>Campaigns</h3>

        {campaigns.map(c => (
          <div key={c._id}>

            <p>{c.title}</p>

            <button onClick={() => deleteCampaign(c._id)}>
              Delete
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}

export default AdminDashboard;