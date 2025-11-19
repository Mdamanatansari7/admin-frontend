import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  loginAdminThunk,
  clearAdminError,
  clearAdminSuccess
} from "../../features/adminAuthSlice";
import { useNavigate } from "react-router-dom";
import { getAdminProfileThunk } from "../../features/adminProfileSlice";

export default function AdminAuthPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const { loading, error, success } = useSelector((state) => state.adminauth);
  const { admin } = useSelector((state) => state.adminProfile);

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearAdminError());
dispatch(clearAdminSuccess());
    try {
      await dispatch(loginAdminThunk(loginForm)).unwrap();
      dispatch(getAdminProfileThunk());
    } catch {
      console.log("Login failed");
    }
  };

  useEffect(() => {
    if (admin) {
      navigate("/");
    }
  }, [admin, navigate]);

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-900 px-4'>
      <div className='w-full max-w-xl bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6'>
        <h1 className='text-3xl font-bold text-center text-white mb-2'>
          Admin Login
        </h1>

        {/* Error / Success messages */}
        {error && (
          <p className='text-center text-sm text-red-300 bg-gray-900/40 py-2 rounded-lg'>
            {error}
          </p>
        )}
        {success && (
          <p className='text-center text-sm text-green-300 bg-gray-900/40 py-2 rounded-lg'>
            Logged in successfully
          </p>
        )}

        {/* Login Form */}
        <form onSubmit={handleLoginSubmit} className='space-y-4 mt-2'>
          <div>
            <label className='block text-sm text-gray-300 mb-1'>Email</label>
            <input
              type='email'
              name='email'
              value={loginForm.email}
              onChange={handleLoginChange}
              className='w-full p-3 rounded-lg bg-gray-700 text-white outline-none'
              placeholder='admin@example.com'
              required
            />
          </div>

          <div>
            <label className='block text-sm text-gray-300 mb-1'>Password</label>
            <input
              type='password'
              name='password'
              value={loginForm.password}
              onChange={handleLoginChange}
              className='w-full p-3 rounded-lg bg-gray-700 text-white outline-none'
              placeholder='******'
              required
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold py-3 rounded-lg mt-2'
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
