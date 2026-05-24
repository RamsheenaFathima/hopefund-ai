const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)

.then(() => {
    console.log("MongoDB Connected");
})

.catch((err) => {
    console.log(err);
});

// Test Route
app.get("/", (req, res) => {
    res.send("HopeFund Backend Running");
});

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/campaign", require("./routes/campaign"));
app.use("/api/donation", require("./routes/donation"));
app.use("/api/payment", require("./routes/payment"));
app.use("/api/user", require("./routes/user"));
app.use("/api/admin", require("./routes/admin"));

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});