const router = require("express").Router();

const Campaign = require("../models/Campaign");
const authMiddleware = require("../middleware/authMiddleware");


// DONATE API

router.post("/:id", authMiddleware, async (req, res) => {

    try {

        const { amount } = req.body;

        const campaign = await Campaign.findById(req.params.id);

        if (!campaign) {
            return res.status(404).json({
                message: "Campaign not found"
            });
        }

        // update raised amount
        campaign.raisedAmount += amount;

        await campaign.save();

        res.status(200).json({
            message: "Donation Successful",
            raisedAmount: campaign.raisedAmount
        });

    } catch (err) {
        res.status(500).json(err);
    }

});
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const donations = await Donation.find({ userId: req.user.id })
      .populate("campaignId", "title");

    res.json(donations);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;