const Post = require("../model/post.model.js");

const getPost = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
};

const getPostById = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json(post);
    } catch (err) {
        console.log(err);
        const status = err.name === "CastError" ? 400 : 500;
        res.status(status).json({ message: err.message });
    }
};

const createPost = async (req, res) => {
    try {
        const { username, title, description } = req.body || {};
        const posts = await Post.create({ username, title, description });
        res.status(201).json(posts);
    } catch (err) {
        console.log(err);
        const status = err.name === "ValidationError" ? 400 : 500;
        res.status(status).json({ message: err.message });
    }
};

const editPost = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, title, description } = req.body || {};
        const post = await Post.findByIdAndUpdate(
            id,
            { username, title, description },
            { new: true, runValidators: true }
        );

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json(post);
    } catch (err) {
        console.log(err);
        const status = err.name === "CastError" || err.name === "ValidationError" ? 400 : 500;
        res.status(status).json({ message: err.message });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findByIdAndDelete(id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json({ message: "Post deleted successfully", post });
    } catch (err) {
        console.log(err);
        const status = err.name === "CastError" ? 400 : 500;
        res.status(status).json({ message: err.message });
    }
};

module.exports = { getPost, getPostById, createPost, editPost, deletePost };