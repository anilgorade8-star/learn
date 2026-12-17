
const User = require("../model/user.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

require("dotenv").config();

// REGISTER
const register = async (req, res) => {
    try {
        const { username, email, password } = req.body || {};

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Please provide all fields"
            });
        }

        const isExist = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (isExist) {
            return res.status(400).json({
                message: "Username or email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        });

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        res.status(201).json({
            message: "Registration successful",
            token
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


// LOGIN
const login = async (req, res) => {
    try {
        const { username, email, password } = req.body || {};

        if ((!username && !email) || !password) {
            return res.status(400).json({
                message: "Provide username or email and password"
            });
        }

        const user = await User.findOne({
            $or: [
                ...(username ? [{ username }] : []),
                ...(email ? [{ email }] : [])
            ]
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        res.json({
            message: "Login successful",
            token
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

const logout = async (req, res) => {
    try {

        res.status(200).json({
            message: "Logout successful"
        });

    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

module.exports = { register, login ,logout};
