import  { useState } from "react";
import { registerAdminThunk, clearAdminError } from "../features/adminAuthSlice";
import { useDispatch, useSelector } from "react-redux";

export default function CreateAdmin() {
  
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.adminauth);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    coordinatorOf: "",
  });

  const games = [
     "cricket",
    "football",
    "basketball",
    "volleyball",
    "badminton",
    "tug of war",
    "carrom",
    "athletics",
    "rangoli",
    "chess",
    "face painting",
    "mehandi",
    "shot put"
  ];

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = (e) => {
    e.preventDefault();
    dispatch(clearAdminError());
    dispatch(registerAdminThunk(form));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d] px-4">
      <div className="w-full max-w-xl bg-gray-900 rounded-2xl p-8 shadow-xl space-y-6">
        <h1 className="text-2xl font-bold text-white text-center">Create Admin</h1>

        {error && <p className="text-red-300 text-center">{error}</p>}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Full Name</label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              className="w-full bg-gray-700 text-white p-3 rounded-lg mt-1"
              required
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              className="w-full bg-gray-700 text-white p-3 rounded-lg mt-1"
              required
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              className="w-full bg-gray-300 text-white p-3 rounded-lg mt-1"
              required
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Coordinator Of</label>
            <select
              name="coordinatorOf"
              onChange={handleChange}
              className="w-full bg-gray-700 text-white p-3 rounded-lg mt-1"
              required
            >
              <option value="">Select Game</option>
              {games.map((g) => (
                <option key={g} value={g}>
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <button
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg mt-4"
          >
            {loading ? "Creating..." : "Create Admin"}
          </button>
        </form>
      </div>

      
    </div>
  );
}
