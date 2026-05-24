const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");


// REGISTER API

router.post("/register", async(req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check existing user
        const existingUser = await User.findOne({ email });

        if(existingUser) {

            return res.status(400).json({
                message: "User already exists"
            });

        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "User Registered Successfully"
        });

    } catch(err) {

        res.status(500).json(err);

    }

});


// LOGIN API

router.post("/login", async(req, res) => {

    try {

        const { email, password } = req.body;

        // Check user exists
        const user = await User.findOne({ email });

        if(!user) {

            return res.status(400).json({
                message: "User not found"
            });

        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch) {

            return res.status(400).json({
                message: "Invalid password"
            });

        }

        // Generate JWT token
        const token = jwt.sign(

            {
                id: user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }

        );

        res.status(200).json({

            message: "Login Successful",

            token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }

        });

    } catch(err) {

        res.status(500).json(err);

    }

});

module.exports = router;