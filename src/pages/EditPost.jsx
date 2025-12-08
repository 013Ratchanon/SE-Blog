// src/pages/EditPost.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [author, setAuthor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // ⭐ โหลดโพสต์ที่ต้องแก้จาก localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("editingPost"));

    if (!saved || saved.id !== Number(id)) {
      alert("ไม่พบข้อมูลโพสต์");
      navigate("/");
      return;
    }

    setTitle(saved.title);
    setDescription(saved.description);
    setImageUrl(saved.image);
    setAuthor(saved.author);
    setDate(saved.date);
    setTime(saved.time);
  }, [id]);

  // ⭐ บันทึกข้อมูลใหม่กลับไป localStorage
  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedPost = {
      id: Number(id),
      title,
      description,
      image: imageUrl,
      author,
      date,
      time,
    };

    const stored = JSON.parse(localStorage.getItem("blogPosts")) || [];
    const updatedList = stored.map((p) =>
      p.id === Number(id) ? updatedPost : p
    );

    localStorage.setItem("blogPosts", JSON.stringify(updatedList));
    localStorage.removeItem("editingPost");

    navigate("/"); // กลับหน้าแรก
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-base-200 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">✏️ Edit Blog Post</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* TITLE */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Post Title</span>
          </label>
          <input
            type="text"
            className="input input-bordered"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* AUTHOR */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Author</span>
          </label>
          <input
            type="text"
            className="input input-bordered"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        {/* DATE */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Publish Date</span>
          </label>
          <input
            type="date"
            className="input input-bordered"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        {/* TIME */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Publish Time</span>
          </label>
          <input
            type="time"
            className="input input-bordered"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>

        {/* IMAGE */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Cover Image URL</span>
          </label>
          <input
            type="text"
            className="input input-bordered"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </div>

        {imageUrl && (
          <img src={imageUrl} className="rounded-lg shadow-md" alt="preview" />
        )}

        {/* DESCRIPTION */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Content</span>
          </label>
          <textarea
            className="textarea textarea-bordered h-40"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="flex justify-between mt-6">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>

          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPost;
