import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSchedulesThunk,
  createScheduleThunk,
  updateScheduleThunk,
  deleteScheduleThunk,
  clearScheduleError,
  clearScheduleSuccess,
} from "../../features/scheduleSlice";

const GAME_OPTIONS = [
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

const TEAM_OPTIONS = ["CSE", "ECE", "ME", "CE", "EEE", "MCA"];

const AdminSchedule = () => {
  const dispatch = useDispatch();
  const { schedules, loading, error, successMessage } = useSelector(
    (state) => state.schedule
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [toast, setToast] = useState(null);

  const [formData, setFormData] = useState({
    gameName: "",
    teamA: "",
    teamB: "",
    venue: "",
    startTime: "",
    endTime: "",
    match_live_url: "",
  });

  useEffect(() => {
    if (!schedules || schedules.length === 0)
      dispatch(fetchSchedulesThunk());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      setToast({ type: "error", message: error });
      const t = setTimeout(() => {
        setToast(null);
        dispatch(clearScheduleError());
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (successMessage) {
      setToast({ type: "success", message: successMessage });
      const t = setTimeout(() => {
        setToast(null);
        dispatch(clearScheduleSuccess());
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [successMessage, dispatch]);

  const openCreateForm = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData({
      gameName: "",
      teamA: "",
      teamB: "",
      venue: "",
      startTime: "",
      endTime: "",
      match_live_url: "",
    });
    setIsFormOpen(true);
  };

  const openEditForm = (schedule) => {
    setIsEditing(true);
    setEditingId(schedule._id);
    setFormData({
      gameName: schedule.gameName || "",
      teamA: schedule.teamA || "",
      teamB: schedule.teamB || "",
      venue: schedule.venue || "",
      startTime: schedule.startTime ? schedule.startTime.slice(0, 16) : "",
      endTime: schedule.endTime ? schedule.endTime.slice(0, 16) : "",
      match_live_url: schedule.match_live_url || "",
    });
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(clearScheduleError());
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      gameName: formData.gameName,
      teamA: formData.teamA,
      teamB: formData.teamB,
      venue: formData.venue,
      startTime: formData.startTime,
      endTime: formData.endTime,
      match_live_url: formData.match_live_url || undefined,
    };

    try {
      if (isEditing && editingId) {
        await dispatch(
          updateScheduleThunk({ id: editingId, updates: payload })
        ).unwrap();
      } else {
        await dispatch(createScheduleThunk(payload)).unwrap();
      }
      handleCloseForm();
    } catch (err) {}
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await dispatch(deleteScheduleThunk(id)).unwrap();
      } catch (err) {}
    }
  };

  const formatDateTime = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso);
    return d.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] px-4 py-8 sm:px-6 lg:px-10 relative text-white">

      {/* Toast */}
      {toast && (
        <div className="fixed right-4 top-4 z-50">
          <div
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm shadow-lg border
              ${
                toast.type === "error"
                  ? "bg-red-700 border-red-700 text-black"
                  : "bg-green-900/40 border-green-700 text-green-300"
              }`}
          >
            <span>{toast.message}</span>
            <button
              onClick={() => setToast(null)}
              className="ml-2 text-xs opacity-70 hover:opacity-100"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center bg-black/50">
          <div className="flex items-center gap-3 rounded-lg bg-[#1a1a1a] px-4 py-3 shadow-md">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-400 border-t-transparent"></div>
            <span className="text-sm text-gray-300">Processing...</span>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Schedule Management</h1>
            <p className="text-sm text-gray-400">
              Create, edit and manage schedules.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 disabled:opacity-60"
          >
            + Add Schedule
          </button>
        </div>

        <div className="overflow-hidden rounded-xl bg-[#1a1a1a] shadow-sm border border-[#333]">
          <div className="border-b border-[#333] px-4 py-3 sm:px-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-300">
              All Schedules
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#333] text-sm text-gray-200">
              <thead className="bg-[#111]">
                <tr>
                  {["Game", "Teams", "Venue", "Start", "End", "Live", "Actions"].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#333] bg-[#1a1a1a]">
                {schedules?.length > 0 ? (
                  schedules.map((sch) => (
                    <tr key={sch._id} className="hover:bg-[#222]">
                      <td className="px-4 py-3">
                        <span className="bg-blue-900/40 text-blue-300 rounded-full px-3 py-1 text-xs">
                          {sch.gameName}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="bg-[#333] px-2 py-1 rounded">
                            {sch.teamA?.toUpperCase()}
                          </span>
                          <span className="text-gray-500 text-[10px]">VS</span>
                          <span className="bg-[#333] px-2 py-1 rounded">
                            {sch.teamB?.toUpperCase()}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-3">{sch.venue}</td>

                      <td className="px-4 py-3 text-gray-400">
                        {formatDateTime(sch.startTime)}
                      </td>

                      <td className="px-4 py-3 text-gray-400">
                        {formatDateTime(sch.endTime)}
                      </td>

                      <td className="px-4 py-3">
                        {sch.match_live_url ? (
                          <a
                            href={sch.match_live_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-green-400 underline text-xs"
                          >
                            View
                          </a>
                        ) : (
                          <span className="text-gray-500 text-xs">—</span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => openEditForm(sch)}
                            className="px-3 py-1 rounded bg-[#333] hover:bg-[#444] text-xs"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(sch._id)}
                            className="px-3 py-1 rounded bg-red-900/40 hover:bg-red-800 text-red-300 text-xs"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-6 text-center text-gray-400"
                    >
                      No schedules found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* FORM MODAL */}
        {isFormOpen && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 px-4">
            <div className="w-full max-w-xl rounded-2xl bg-[#1a1a1a] shadow-xl border border-[#333]">
              <div className="flex justify-between items-center border-b border-[#333] px-5 py-3">
                <div>
                  <h3 className="text-white text-base font-semibold">
                    {isEditing ? "Edit Schedule" : "Create Schedule"}
                  </h3>
                  <p className="text-xs text-gray-400">Fill in details.</p>
                </div>

                <button
                  onClick={handleCloseForm}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 px-5 py-4">

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs text-gray-300">Game</label>
                    <select
                      name="gameName"
                      value={formData.gameName}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white"
                      required
                    >
                      <option value="">Select game</option>
                      {GAME_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-300">Venue</label>
                    <input
                      type="text"
                      name="venue"
                      value={formData.venue}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs text-gray-300">Team A</label>
                    <select
                      name="teamA"
                      value={formData.teamA}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white"
                      required
                    >
                      <option value="">Select team</option>
                      {TEAM_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-300">Team B</label>
                    <select
                      name="teamB"
                      value={formData.teamB}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white"
                      required
                    >
                      <option value="">Select team</option>
                      {TEAM_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs text-gray-300">Start Time</label>
                    <input
                      type="datetime-local"
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-300">End Time</label>
                    <input
                      type="datetime-local"
                      name="endTime"
                      value={formData.endTime}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-300">Live URL (optional)</label>
                  <input
                    type="url"
                    name="match_live_url"
                    value={formData.match_live_url}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#333] rounded px-3 py-2 text-sm text-white"
                  />
                </div>

                <div className="flex justify-end gap-2 border-t border-[#333] pt-4">
                  <button
                    type="button"
                    onClick={handleCloseForm}
                    className="px-4 py-2 text-sm text-gray-300 hover:bg-[#222] rounded"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 rounded text-white"
                  >
                    {isEditing ? "Update" : "Create"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminSchedule;
