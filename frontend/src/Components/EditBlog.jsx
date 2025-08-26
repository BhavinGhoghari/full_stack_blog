import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const EditBlog = () => {
  const navigate = useNavigate();
  const [blog, setBlog] = useState();
  const params = useParams();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const fetchBlog = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/blog/${params.id}`);
      const result = await res.json();
      setBlog(result.data);
      reset(result.data);
    } catch {
      toast.error("Failed to fetch blog details");
    }
  };

  const formSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("content", data.content);
      formData.append("image", data.image[0]);
      formData.append("author", data.author);

      await fetch("http://localhost:8000/api/blog", {
        method: "POST",
        body: formData,
      });

      toast.success("Blog updated successfully!");
      setTimeout(() => navigate("/"), 1000);
    } catch {
      toast.error("Error updating blog");
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`http://localhost:8000/api/blog/${params.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success("Blog deleted successfully!");
        setTimeout(() => navigate("/"), 1000);
      } else {
        const errorData = await res.json();
        toast.error(
          "Failed to delete blog: " + (errorData.message || "Unknown error")
        );
      }
    } catch (error) {
      // alert("Delete error:", error);
      toast.error("Something went wrong while deleting.");
    }
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between mb-4">
        <h4>Edit Blog</h4>
        <a href="/" className="btn btn-primary">
          Back
        </a>
      </div>

      <div className="card shadow-sm border-0">
        <form onSubmit={handleSubmit(formSubmit)}>
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                {...register("title", { required: true })}
                type="text"
                className={`form-control ${errors.title ? "is-invalid" : ""}`}
                placeholder="Enter blog title"
              />
              {errors.title && (
                <div className="invalid-feedback">Title is required</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Content</label>
              <textarea
                {...register("content", { required: true })}
                className={`form-control ${errors.content ? "is-invalid" : ""}`}
                rows="6"
                placeholder="Enter blog content"
              ></textarea>
              {errors.content && (
                <div className="invalid-feedback">Content is required</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Image</label>
              <input
                {...register("image")}
                type="file"
                className={`form-control ${errors.image ? "is-invalid" : ""}`}
              />
              {blog?.image && (
                <img
                  src={`http://localhost:8000/storage/${blog.image}`}
                  alt="Blog"
                  className="img-thumbnail mt-2"
                  style={{ width: "100px", height: "100px" }}
                />
              )}
              {errors.image && (
                <div className="invalid-feedback">Image is required</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Author</label>
              <input
                {...register("author", { required: true })}
                type="text"
                className={`form-control ${errors.author ? "is-invalid" : ""}`}
                placeholder="Enter author name"
              />
              {errors.author && (
                <div className="invalid-feedback">Author is required</div>
              )}
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4">
              <button type="submit" className="btn btn-success btn-sm">
                Update Blog
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete Blog"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Delete Modal */}
      {/* {showDeleteModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1050 }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            style={{ zIndex: 1060 }}
          >
            <div className="modal-content shadow">
              <div className="modal-header">
                <h5 className="modal-title">Delete Blog</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this blog post?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default EditBlog;
