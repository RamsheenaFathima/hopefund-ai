const router = require("express").Router();
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");
const Donation = require("../models/Donation");
const Campaign = require("../models/Campaign");

// GET PROFILE
router.get("/profile", authMiddleware, async (req, res) => {
  try {

    const user = await User.findById(req.user.id).select("-password");

    const donations = await Donation.find({ userId: req.user.id });
    const campaigns = await Campaign.find({ createdBy: req.user.id });

    const totalDonated = donations.reduce(
      (sum, d) => sum + d.amount,
      0
    );

    res.json({
      user,
      totalDonated,
      campaignsCreated: campaigns.length,
      donationsCount: donations.length
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;