import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../services/auth"; // <-- IMPORTANT
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser({ email, password });

      // success message
      toast.success("Login Successful!");

      setEmail("");
      setPassword("");

      // token save
      localStorage.setItem("token", res.data.token);

      console.log("User Logged In:", res.data);

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-3">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Password</label>
            <input
              type="password"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="w-full bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700">
            Login
          </button>

          <p className="text-center mt-3">
            Don’t have an account?
            <Link to="/register" className="text-blue-600 ml-1">Register</Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Login;
