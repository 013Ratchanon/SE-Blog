// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BlogCard from "../components/BlogCard";

const Home = ({ isLoggedIn }) => {
  const navigate = useNavigate();

  const [posts, setPosts] = useState(() => {
    const stored = localStorage.getItem("blogPosts");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
  }, [posts]);

  const handleCreatePost = () => navigate("/create-post");

  const handleEditPost = (id) => {
    const post = posts.find((p) => p.id === id);

    if (post) {
      localStorage.setItem("editingPost", JSON.stringify(post));
      navigate(`/edit/${id}`);
    }
  };

  const handleViewPost = (id) => {
    const post = posts.find((p) => p.id === id);

    if (post) {
      localStorage.setItem("viewPost", JSON.stringify(post));
      navigate(`/post/${id}`);
    }
  };

  const handleDeletePost = (id) => {
    if (window.confirm("คุณต้องการลบโพสต์นี้หรือไม่?")) {
      setPosts(posts.filter((post) => post.id !== id));
    }
  };

  // ⭐ NEW : ไปยังหน้า Author
  const handleAuthor = (name) => {
    localStorage.setItem("authorName", name);
    navigate(`/author/${name}`);
  };

  return (
    <div className="px-6 py-10 max-w-5xl mx-auto space-y-8">
      <section className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">SE-Blog</h1>
        <p className="text-lg opacity-80">
          แหล่งรวมบทความเกี่ยวกับ Software Engineering และเทคโนโลยี
        </p>

        {isLoggedIn && (
          <button onClick={handleCreatePost} className="btn btn-primary mt-4">
            สร้างโพสต์ใหม่
          </button>
        )}
      </section>

      <section className="space-y-8">
        {posts.map((post, index) => (
          <BlogCard
            key={post.id}
            post={post}
            index={index}
            isLoggedIn={isLoggedIn}
            onEdit={handleEditPost}
            onDelete={handleDeletePost}
            onView={handleViewPost}
            onAuthor={handleAuthor}
          />
        ))}
      </section>
    </div>
  );
};

export default Home;
