import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";

const EditPost = () => {
    const [username, setUsername] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await api.get(`/posts/${id}`);
                setUsername(res.data.username || "");
                setTitle(res.data.title || "");
                setDescription(res.data.description || "");
            } catch (err) {
                console.log(err);
            }
        };

        if (id) {
            fetchPost();
        }
    }, [id]);

    const handleEdit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.put(`/posts/edit/${id}`, {
                username,
                title,
                description,
            });

            console.log(res.data);
            alert("Post updated successfully");
            navigate("/");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <h2>Edit Post</h2>
            <form onSubmit={handleEdit}>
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

                <button type="submit">EditPost</button>
            </form>
        </div>
    );
};

export default EditPost;
