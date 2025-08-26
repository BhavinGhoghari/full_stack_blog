import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreateBlog = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const formSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("content", data.content);
      formData.append("image", data.image[0]);
      formData.append("author", data.author);
      const res = await fetch("http://localhost:8000/api/blog", {
        method: "POST",
        body: formData,
      });
      toast.success("Blog created successfully!");
      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between mb-4">
        <h4>Create Blog</h4>
        <a href="/" className="btn btn-primary ms-2">
          Back
        </a>
      </div>
      <div className="card border-0 shadow-lg">
        <form onSubmit={handleSubmit(formSubmit)}>
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                {...register("title", { required: true })}
                type="text"
                className={`form-control ${errors.title && "is-invalid"}`}
                id="title"
                placeholder="Enter blog title"
              />
              {errors.title && (
                <span className="invalid-feedback">Title is required</span>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Content</label>
              <textarea
                {...register("content", { required: true })}
                className={`form-control ${errors.content && "is-invalid"}`}
                id="content"
                rows="10"
                cols={30}
                placeholder="Enter blog content"
              ></textarea>
              {errors.content && (
                <span className="invalid-feedback">Content is required</span>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Image URL</label>
              <input
                {...register("image", { required: true })}
                type="file"
                className={`form-control ${errors.image && "is-invalid"}`}
                id="image"
              />
              {errors.image && (
                <span className="invalid-feedback">Image is required</span>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Author</label>
              <input
                {...register("author", { required: true })}
                type="text"
                className={`form-control ${errors.author && "is-invalid"}`}
                id="author"
                placeholder="Enter author name"
              />
              {errors.author && (
                <span className="invalid-feedback">
                  Author name is required
                </span>
              )}
            </div>
            <button type="submit" className="btn btn-sm btn-primary">
              Create Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
