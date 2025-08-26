import React, { useEffect, useState } from "react";
import BlogCard from "./BlogCard";

const Blog = () => {
  const [blogs, setBlogs] = useState();

  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/blog");
      const result = await res.json();
      setBlogs(result.data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="container">
      <div className="d-flex justify-content-between pt-5 mb-4">
        <h4>Blog</h4>
        <a href="/create" className="btn btn-primary ms-2">
          Create Post
        </a>
      </div>
      <div className="row">
        {blogs &&
          blogs.map((blog) => {
            return <BlogCard key={blog.id} blog={blog} />;
          })}
      </div>
    </div>
  );
};

export default Blog;
