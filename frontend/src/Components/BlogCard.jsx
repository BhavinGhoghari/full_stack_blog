import React from "react";

const BlogCard = ({ blog }) => {
  return (
    <div className="col-12 col-md-2 col-lg-3">
      <div className="card border-0 shadow-lg m-2">
        {blog.image && (
          <img
            src={`http://localhost:8000/storage/${blog.image}`}
            alt={blog.title}
            className="card-img-top"
          />
        )}
        <div className="card-body">
          <h5 className="h5">{blog.title}</h5>
          <p>{blog.content}</p>
          <p className="text-muted">{blog.author}</p>
          <div className="d-flex align-items-center justify-content-between">
            <a href={`/blog/${blog.id}`} className="btn btn-dark">
              Read More
            </a>
            <a href={`/blog/edit/${blog.id}`} className="text-dark">
              <svg
                width="24px"
                height="24px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.293 2.293a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-13 13A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 .293-.707l10-10 3-3zM14 7.414l-9 9V19h2.586l9-9L14 7.414zm4 1.172L19.586 7 17 4.414 15.414 6 18 8.586z"
                  fill="#0D0D0D"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
