// src/components/BlogCard.jsx
import React from "react";

const BlogCard = ({
  post,
  index,
  isLoggedIn,
  onEdit,
  onDelete,
  onView,
  onAuthor,
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row bg-base-200 shadow-md rounded-xl overflow-hidden ${
        index % 2 !== 0 ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Left Image */}
      <div className="md:w-1/2 w-full h-64">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div className="p-6 md:w-1/2 flex flex-col justify-center space-y-3">
        <h2 className="text-2xl font-bold">{post.title}</h2>

        <p className="text-sm text-gray-500">
          โดย{" "}
          <span
            className="font-semibold text-primary cursor-pointer hover:underline"
            onClick={() => onAuthor(post.author)}
          >
            {post.author}
          </span>{" "}
          • {post.date} • {post.time} น.
        </p>

        <p className="text-gray-700 line-clamp-3">{post.description}</p>

        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onView(post.id)}
            className="btn btn-primary btn-sm"
          >
            อ่านเพิ่มเติม
          </button>

          {isLoggedIn && (
            <>
              <button
                onClick={() => onEdit(post.id)}
                className="btn btn-warning btn-sm"
              >
                แก้ไขโพสต์
              </button>

              <button
                onClick={() => onDelete(post.id)}
                className="btn btn-error btn-sm"
              >
                ลบโพสต์
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
