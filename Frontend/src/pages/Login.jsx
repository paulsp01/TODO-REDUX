
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi.js";
import { loginUser,logoutUser,setError,clearError,setLoading } from "../redux/authSlice.js";

const Login = ({ onLogin }) => {
    const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(
  (state) => state.auth
);
  
  const [form, setForm] = useState({
    email: "",
    password: "",
  });



  const update = (e) => {
    const { name, value } = e.target;
     if (name === "email") {
    setForm({ ...form, email: value });
  } else if (name === "password") {
    setForm({ ...form, password: value });}
   
  };

  const submit = async (e) => {
    e.preventDefault();
   dispatch(clearError())

    if (!form.email.trim() || !form.password) {
      dispatch(setError("Please enter your email and password."));
      return;
    }

    try {
      const res=await login(form);
      dispatch(loginUser(res.data.user))
      navigate(res.data.user.role === "admin" ? "/admin" : "/")
    } catch (err) {
      dispatch(setError(
        err || "Unable to log in."
      ))
    }finally{
      dispatch(setLoading(false))
    }
  };

  return (
    <div className="flex min-h-screen -mb-6 items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8">

        <h1 className="text-center text-3xl font-bold text-white">
          Welcome Back
        </h1>

        <p className="mt-2 text-center text-sm text-slate-400">
          Sign in to manage your tasks.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm text-slate-200">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-200">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={update}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-purple-500"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

         <button
  type="submit"
  disabled={loading}
  className="w-full rounded-lg bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
>
  {loading ? "Signing In..." : "Sign In"}
</button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Don't have an account?
          <Link
            to="/signup"
            className="ml-1 font-semibold text-purple-400"
          >
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
