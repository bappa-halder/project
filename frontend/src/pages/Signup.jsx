import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../features/userSlice";
import toast from "react-hot-toast";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    userName: "",
    phone: "",
    email: "",
    password: "",
    avatar: null,
  });

  const handleChange = (e) => {
    if (e.target.name === "avatar") {
      setFormData({ ...formData, avatar: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
    data.append("userName", formData.userName);
    data.append("phone", formData.phone);
    data.append("email", formData.email);
    data.append("password", formData.password);
    if (formData.avatar) {
      data.append("avatar", formData.avatar);
    }

    await dispatch(registerUser(data)).unwrap();
    toast.success("Registered! Verify your email 📩");
    navigate("/login");
    } catch (error) {
      toast.error(error || "Signup failed");
    }
  };

  return (
    <div className="border p-6 rounded w-full max-w-[400px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <form onSubmit={handleSubmit} encType="multipart/form-data" className="flex flex-col gap-3 ">
        <input
          type="text"
          name="userName"
          placeholder="Username"
          value={formData.userName}
          onChange={handleChange}
          required
          className="py-2 ps-2 border rounded bg-transparent text-sm"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="py-2 ps-2 border rounded bg-transparent text-sm"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="py-2 ps-2 border rounded bg-transparent text-sm"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="py-2 ps-2 border rounded bg-transparent text-sm"
        />

        <input
          type="file"
          name="avatar"
          accept="image/png, image/jpeg"
          onChange={handleChange}
          className="text-sm"
        />

        <button type="submit" className="py-2 bg-indigo-500 text-white rounded">
          {loading ? "Registering..." : "Register"}
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
      <p className="text-center text-sm mt-4">Already have an account? <Link to="/login" className="text-indigo-500">Login</Link></p>
    </div>
  );
};

export default Signup;
