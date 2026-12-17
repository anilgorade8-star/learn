import React, { useState } from "react";
import api from "../api/axios";

const CreatePost = () => {
    const [username, setUsername] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/posts", {
                username,
                title,
                description,
            });

            console.log(res.data);
            alert("Post created successfully");

            setUsername("");
            setTitle("");
            setDescription("");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <h2>Create Post</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                    required
                />

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title"
                    required
                />

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description"
                    required
                />

                <button type="submit">Create Post</button>
            </form>
        </div>
    );
};

export default CreatePost;
