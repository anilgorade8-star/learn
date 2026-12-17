const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const postRouter = require("./routes/post.routes.js");
const auth = require("./routes/auth.routes.js");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", auth);
app.use("/posts", postRouter);

// MongoDB connection

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/post')
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });


app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});