import { useState } from "react";
import API from "../api/axios";

function CreateCampaign() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goalAmount, setGoalAmount] = useState("");

  const handleCreate = async () => {

    try {

      const token = localStorage.getItem("token");

      await API.post(
        "/campaign/create",

        {
          title,
          description,
          goalAmount
        },

        {
          headers: {
            authorization: token
          }
        }
      );

      alert("Campaign Created Successfully");

    } catch (err) {

      console.log(err);
      alert("Failed");

    }
  };

  return (

    <div className="login-container">

      <div className="login-box">

        <h2>Create Campaign 🚀</h2>

        <input
          type="text"
          placeholder="Campaign Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Goal Amount"
          onChange={(e) => setGoalAmount(e.target.value)}
        />

        <button onClick={handleCreate}>
          Create Campaign
        </button>

      </div>

    </div>
  );
}

export default CreateCampaign;