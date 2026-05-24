const router = require("express").Router();
const User = require("../models/User");
const Campaign = require("../models/Campaign");

// SIMPLE ADMIN CHECK
const isAdmin = (req, res, next) => {
  const email = req.headers.email;

  if (email !== "admin@gmail.com") {
    return res.status(403).json({ message: "Not Admin" });
  }

  next();
};

// GET ALL USERS
router.get("/users", isAdmin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET ALL CAMPAIGNS
router.get("/campaigns", isAdmin, async (req, res) => {
  try {
    const campaigns = await Campaign.find().populate("createdBy", "name email");
    res.json(campaigns);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE CAMPAIGN
router.delete("/campaign/:id", isAdmin, async (req, res) => {
  try {
    await Campaign.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;