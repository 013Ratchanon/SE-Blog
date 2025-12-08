// src/pages/Author.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const Author = () => {
  const { name } = useParams(); // ดึงชื่อผู้เขียนจาก URL
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("blogPosts")) || [];
    const filtered = saved.filter((post) => post.author === name);
    setPosts(filtered);
  }, [name]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <button className="btn btn-outline mb-6" onClick={() => navigate(-1)}>
        ← กลับ
      </button>

      <h1 className="text-3xl font-bold mb-4">
        ผู้เขียน: <span className="text-primary">{name}</span>
      </h1>

      <p className="opacity-70 mb-8">ทั้งหมด {posts.length} โพสต์</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="card bg-base-200 shadow-xl cursor-pointer hover:scale-[1.02] transition"
            onClick={() => navigate(`/post/${post.id}`)}
          >
            <figure>
              <img
                src={post.image}
                alt={post.title}
                className="h-48 w-full object-cover"
              />
            </figure>

            <div className="card-body">
              <h2 className="card-title">{post.title}</h2>
              <p className="line-clamp-2">{post.description}</p>

              <div className="text-xs opacity-70 mt-2">
                วันที่ {post.date} • เวลา {post.time}
              </div>

              <div className="card-actions justify-end mt-3">
                <button className="btn btn-primary btn-sm">
                  อ่านเพิ่มเติม
                </button>
              </div>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <p className="text-center opacity-60 col-span-full">
            ผู้เขียนคนนี้ยังไม่มีโพสต์
          </p>
        )}
      </div>
    </div>
  );
};

export default Author;
