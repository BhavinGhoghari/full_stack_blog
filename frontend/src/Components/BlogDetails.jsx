import React, { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BlogDetails = () => {
  const [blog, setBlog] = useState();

  const params = useParams();

  const fetchBlog = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/blog/${params.id}`);
      const result = await res.json();
      setBlog(result.data);
    } catch (error) {
      console.error("Error fetching blog details:", error);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  return (
    <div className="container">
      <div className="d-flex justify-content-between pt-5 mb-4">
        <h4>Blog</h4>
        <div className="d-flex">
          <a href="/" className="btn btn-primary ms-2">
            Back to Home
          </a>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          <h5>{blog && blog.title}</h5>
          <p className="text-muted">
            By <b>{blog && blog.author}</b> on{" "}
            {new Date(blog && blog.created_at).toLocaleDateString()}
          </p>
          {blog && blog.image && (
            <img
              src={`http://localhost:8000/storage/${blog.image}`}
              alt={blog.title}
              className="img-fluid mb-3"
            />
          )}
          <p>{blog && blog.content}</p>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
