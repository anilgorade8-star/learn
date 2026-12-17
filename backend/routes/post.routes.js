const express = require("express");
const Router = express.Router();

const {
    getPost,
    getPostById,
    createPost,
    editPost,
    deletePost
} = require("../controllers/post.controller.js");

const authMiddleware = require("../middleware/auth.middleware.js");

// GET all posts
Router.get("/", authMiddleware, getPost);

// GET single post
Router.get("/:id", authMiddleware, getPostById);

// CREATE post
Router.post("/", authMiddleware, createPost);

// UPDATE post
Router.put("/edit/:id", authMiddleware, editPost);

// DELETE post
Router.delete("/:id", authMiddleware, deletePost);

module.exports = Router;