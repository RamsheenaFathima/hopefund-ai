const router = require("express").Router();

const Campaign = require("../models/Campaign");
const authMiddleware = require("../middleware/authMiddleware");


// CREATE CAMPAIGN

router.post(
    "/create",
    authMiddleware,

    async(req, res) => {

        try {

            const {
                title,
                description,
                goalAmount
            } = req.body;

            const newCampaign = new Campaign({

                title,
                description,
                goalAmount,

                createdBy: req.user.id

            });

            await newCampaign.save();

            res.status(201).json({

                message: "Campaign Created Successfully",

                campaign: newCampaign

            });

        } catch(err) {

            res.status(500).json(err);

        }

    }

);
router.get("/all", async (req, res) => {

    try {

        const campaigns = await Campaign.find()
        .populate("createdBy", "name email");

        const updatedCampaigns = campaigns.map(c => {

            const progress =
  c.goalAmount > 0
    ? (c.raisedAmount / c.goalAmount) * 100
    : 0;

            return {
                ...c._doc,
                progress: Number(progress.toFixed(2))
            };

        });

        res.status(200).json(updatedCampaigns);

    } catch (err) {

        res.status(500).json(err);

    }

});
router.get("/:id", async(req, res) => {

    try {

        const campaign = await Campaign.findById(
            req.params.id
        ).populate("createdBy", "name email");

        if(!campaign) {

            return res.status(404).json({
                message: "Campaign not found"
            });

        }

        res.status(200).json(campaign);

    } catch(err) {

        res.status(500).json(err);

    }

});
router.delete(
    "/:id",
    authMiddleware,

    async(req, res) => {

        try {

            const campaign = await Campaign.findById(
                req.params.id
            );

            if(!campaign) {

                return res.status(404).json({
                    message: "Campaign not found"
                });

            }

            // Check ownership
            if(
                campaign.createdBy.toString()
                !== req.user.id
            ) {

                return res.status(403).json({
                    message: "Unauthorized"
                });

            }

            await campaign.deleteOne();

            res.status(200).json({
                message: "Campaign Deleted Successfully"
            });

        } catch(err) {

            res.status(500).json(err);

        }

    }

);
router.put(
    "/:id",
    authMiddleware,

    async(req, res) => {

        try {

            const campaign = await Campaign.findById(
                req.params.id
            );

            if(!campaign) {

                return res.status(404).json({
                    message: "Campaign not found"
                });

            }

            // Ownership check
            if(
                campaign.createdBy.toString()
                !== req.user.id
            ) {

                return res.status(403).json({
                    message: "Unauthorized"
                });

            }

            const updatedCampaign =
            await Campaign.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new: true
                }

            );

            res.status(200).json({

                message: "Campaign Updated Successfully",

                updatedCampaign

            });

        } catch(err) {

            res.status(500).json(err);

        }

    }

);

module.exports = router;