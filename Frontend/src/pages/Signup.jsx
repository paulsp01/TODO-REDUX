
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import {register} from "../api/authApi.js"
import { useNavigate } from "react-router-dom";
import {createUser,setLoading,setError,clearError} from "../redux/authSlice.js";
const Signup = () => {
  const dispatch = useDispatch();
const navigate = useNavigate();

const { loading, error } = useSelector((state) => state.auth)

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

 

const update = (e) => {
  const { name, value } = e.target;
console.log(name,value)
  if (name === "name") {
    setForm({ ...form, name: value });
  } else if (name === "email") {
    setForm({ ...form, email: value });
  } else if (name === "password") {
    setForm({ ...form, password: value });
  } else if (name === "confirmPassword") {
    setForm({ ...form, confirmPassword: value });
  }
};

  const submit = async (e) => {
   e.preventDefault();

  dispatch(clearError());


     if (
    !form.name.trim() ||
    !form.email.trim() ||
    !form.password ||
    !form.confirmPassword
  ) {
    dispatch(setError("Please fill in all fields."));
    return;
  }


    if (form.password !== form.confirmPassword) {
      dispatch(setError("Passwords do not match."));
      return;
    }

    try {
       dispatch(setLoading(true));

    const res=await register({
      name: form.name,
      email: form.email,
      password: form.password,
    });
    console.log("res",res)

     dispatch(createUser(res.data.user));
    navigate("/login")
      
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "Unable to create account."));
    }finally{
      dispatch(setLoading(false))
    }
  };

  return (
    <div className="flex min-h-screen -mb-6 items-center justify-center bg-slate-950 px-4 py-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">

        <h1 className="text-center text-3xl font-bold text-white">
          Create Account
        </h1>

        <p className="mt-2 text-center text-sm text-slate-400">
          Create an account and manage your tasks.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-4">

          <div>
            <label className="mb-2 block text-sm text-slate-200">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Enter your name"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-purple-500"
            />
          </div>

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

          <div>
            <label className="mb-2 block text-sm text-slate-200">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={update}
              placeholder="Confirm your password"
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
  className="w-full rounded-lg bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
>
  {loading ? "Creating Account..." : "Create Account"}
</button>

        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?
          <Link
            to="/login"
            className="ml-1 font-semibold text-purple-400"
          >
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
