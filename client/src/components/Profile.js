import { useEffect, useState } from "react";
import API from "../api/axios";

function Profile() {

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/user/profile", {
        headers: {
          authorization: localStorage.getItem("token")
        }
      });

      setProfile(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="container">

      <h2 className="title">My Profile</h2>

      <div className="card">

        <h3>Name: {profile.user.name}</h3>
        <p>Email: {profile.user.email}</p>

        <hr />

        <p>Total Donated: ₹{profile.totalDonated}</p>
        <p>Campaigns Created: {profile.campaignsCreated}</p>
        <p>Total Donations: {profile.donationsCount}</p>

      </div>

    </div>
  );
}

export default Profile;