import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";
import Contact from "./Components/Contact";
import Blog from "./Components/Blog";
import Card from "./Components/BlogCard";
import CreateBlog from "./Components/CreateBlog";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import BlogDetails from "./Components/BlogDetails";
import EditBlog from "./Components/EditBlog";
import Login from "./Components/Login";
import Register from "./Components/Register";

function App() {
  return (
    <>
      <div className="bg-dark text-white d-flex align-items-center justify-content-between text-center p-2 shadow-lg mb-5">
        <h1>React-Laravel Blog App</h1>
        <a href="/login">
          <button className="btn btn-warning text-white">Login</button>
        </a>
      </div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Blog />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/blog/edit/:id" element={<EditBlog />} />
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
