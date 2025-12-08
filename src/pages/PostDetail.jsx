// src/pages/PostDetail.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const posts = JSON.parse(localStorage.getItem("blogPosts")) || [];
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <div className="p-6 text-center text-xl">ไม่พบโพสต์</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-96 object-cover rounded-xl mb-6 shadow"
      />

      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

      <p className="text-gray-500 mb-6">
        โดย <span className="font-semibold">{post.author}</span> • {post.date} •{" "}
        {post.time} น.
      </p>

      <p className="text-lg leading-relaxed">{post.description}</p>

      <button className="btn btn-outline mt-6" onClick={() => navigate(-1)}>
        ← ย้อนกลับ
      </button>
    </div>
  );
};

export default PostDetail;
