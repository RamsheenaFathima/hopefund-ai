const mongoose = require("mongoose");

const CampaignSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    goalAmount: {
        type: Number,
        required: true
    },

    raisedAmount: {
    type: Number,
    default: 0
},

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    donations: [
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        amount: Number,
        date: {
            type: Date,
            default: Date.now
        }
    }
]

}, { timestamps: true });

module.exports = mongoose.model(
    "Campaign",
    CampaignSchema
);