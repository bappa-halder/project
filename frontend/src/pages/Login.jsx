import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../features/userSlice";
import toast from "react-hot-toast";

const Login = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { error } = useSelector((state) => state.user);
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await dispatch(loginUser(formData)).unwrap()
            toast.success("Login successful 🎉");
            navigate("/")
        } catch (error) {
            toast.error(err || "Login failed");
        }
    }
    return (
        <>
            <div className="border p-6 rounded w-full max-w-[400px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <form action="" onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Enter your email id" className="py-2 ps-2 border rounded bg-transparent text-sm" />
                    <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} placeholder="Enter password" className="py-2 ps-2 border rounded bg-transparent text-sm" />
                    {error && (
                        <p className="text-red-500 text-sm text-center">
                            {error}
                        </p>
                    )}
                    <button type="submit" className="py-2 bg-indigo-500 text-white rounded">Login</button>
                </form>
                <p className="text-center text-sm mt-4">Don't have an account? <Link to="/signup" className="text-indigo-500">Register</Link></p>
            </div>
        </>
    )
}

export default Login