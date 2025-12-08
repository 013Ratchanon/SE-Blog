// src/pages/Create.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [author, setAuthor] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const now = new Date();

    const postData = {
      id: Date.now(),
      title,
      description,
      image,
      author,
      date: now.toLocaleDateString("th-TH"),
      time: now.toLocaleTimeString("th-TH"),
    };

    const existing = JSON.parse(localStorage.getItem("blogPosts") || "[]");
    existing.unshift(postData);

    localStorage.setItem("blogPosts", JSON.stringify(existing));

    navigate("/");
  };

  return (
    <div className="px-6 py-10 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">สร้างโพสต์ใหม่</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">หัวข้อเรื่อง</label>
          <input
            className="input input-bordered w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">รายละเอียด</label>
          <textarea
            className="textarea textarea-bordered w-full"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">รูปภาพ (URL)</label>
          <input
            className="input input-bordered w-full"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">ผู้เขียน</label>
          <input
            className="input input-bordered w-full"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary mt-4">
          บันทึกโพสต์
        </button>
      </form>
    </div>
  );
};

export default Create;
