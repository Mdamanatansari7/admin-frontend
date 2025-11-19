import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  adminRegisterUserThunk,
  clearRegisterState,
} from "../../features/adminRegisterUserSlice";

export default function AdminRegisterUser() {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector(
    (state) => state.adminRegisterUser
  );

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    year: "",
    branch: "",
    rollNumber: "",
    whatsappNumber: "",
    contactNumber: "",
    gender: "",
    sports: [],
  });

  const sportsList = [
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
    "shot put",
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleSports = (sport) => {
    setForm((prev) => ({
      ...prev,
      sports: prev.sports.includes(sport)
        ? prev.sports.filter((s) => s !== sport)
        : [...prev.sports, sport],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(adminRegisterUserThunk(form));
  };

  useEffect(() => {
    if (success || error) {
      setTimeout(() => dispatch(clearRegisterState()), 3000);
    }
  }, [success, error]);

  return (
    <div className='min-h-screen flex justify-center items-start pt-10 pb-16 bg-linear-to-br from-gray-900 via-black to-gray-800'>
      <div className='w-full max-w-4xl p-8 backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20'>
        <h2 className='text-3xl font-bold text-center mb-6 text-white'>
          Register New User
        </h2>

        {/* Messages */}
        {success && (
          <p className='text-green-400 text-center mb-3 bg-green-700/20 py-2 rounded-md'>
            {success}
          </p>
        )}
        {error && (
          <p className='text-red-400 text-center mb-3 bg-red-700/20 py-2 rounded-md'>
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className='grid grid-cols-1 md:grid-cols-2 gap-6'
        >
          {/* Input Group */}
          {[
            { label: "First Name", name: "firstName" },
            { label: "Last Name", name: "lastName" },
            { label: "Email", name: "email", type: "email" },
            { label: "Branch", name: "branch" },
            { label: "Roll Number", name: "rollNumber" },
            { label: "WhatsApp Number", name: "whatsappNumber" },
            { label: "Contact Number", name: "contactNumber" },
          ].map((field) => (
            <div key={field.name} className='flex flex-col'>
              <label className='text-gray-300 mb-1'>{field.label}</label>
              <input
                type={field.type || "text"}
                name={field.name}
                onChange={handleChange}
                className='p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 transition-all'
                placeholder={field.label}
              />
            </div>
          ))}

          {/* Select Year */}
          <div className='flex flex-col'>
            <label className='text-gray-300 mb-1'>Year</label>
            <select
              name='year'
              onChange={handleChange}
              className='p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 transition-all'
            >
              <option value=''>Select Year</option>
              <option value='first'>First</option>
              <option value='second'>Second</option>
              <option value='third'>Third</option>
              <option value='fourth'>Fourth</option>
            </select>
          </div>

          {/* Gender */}
          <div className='flex flex-col'>
            <label className='text-gray-300 mb-1'>Gender</label>
            <select
              name='gender'
              onChange={handleChange}
              className='p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 transition-all'
            >
              <option value=''>Select Gender</option>
              <option value='male'>Male</option>
              <option value='female'>Female</option>
              <option value='other'>Other</option>
            </select>
          </div>

          {/* Sports Selection Full Width */}
          <div className='col-span-1 md:col-span-2'>
            <label className='text-gray-300 mb-2 block font-semibold'>
              Select Sports
            </label>

            <div className='flex flex-wrap gap-3'>
              {sportsList.map((sport) => (
                <button
                  key={sport}
                  type='button'
                  onClick={() => toggleSports(sport)}
                  className={`px-4 py-2 rounded-full border text-sm transition-all ${
                    form.sports.includes(sport)
                      ? "bg-blue-600 border-blue-500 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className='col-span-1 md:col-span-2 mt-6'>
            <button
              type='submit'
              disabled={loading}
              className='w-full py-3 bg-blue-600 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow-xl disabled:bg-gray-700'
            >
              {loading ? "Submitting..." : "Register User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
