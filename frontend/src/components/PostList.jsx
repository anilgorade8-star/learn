import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

const PostList = () => {

    const navigate = useNavigate();

    const [posts, setPosts] = useState([]);

    const getPost = async () => {
        try {
            const res = await api.get("/posts");
            setPosts(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getPost();
    }, []);

    const handleDelete = async (id) => {
        try {
            await api.delete(`/posts/${id}`);
            setPosts((prev) => prev.filter((data) => data._id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            {posts.map((data) => (
                <div key={data._id}>
                    <h2>{data.username}</h2>
                    <h2>{data.title}</h2>
                    <h2>{data.description}</h2>
                    <button onClick={() => { navigate(`/edit/${data._id}`); }}>edit</button>
                    <button onClick={() => { handleDelete(data._id); }}>delete</button>
                </div>
            ))}
        </div>
    );
};

export default PostList;
