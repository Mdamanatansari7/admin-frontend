import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsersThunk,
  updateUserStatusThunk,
  deleteUserThunk,
} from "../../features/participantsSlice";
import toast from "react-hot-toast";

export default function Participants() {
  const dispatch = useDispatch();
  const { users = [] } = useSelector((state) => state.participants);

  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [selectedSport, setSelectedSport] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    if (!users || users.length === 0) {
      dispatch(fetchUsersThunk())
        .unwrap()
        .catch((err) => toast.error(err || "Failed to load users"));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getFullName = (user) => `${user.firstName} ${user.lastName}`;
  const formatSports = (sports) => (sports?.length ? sports.join(", ") : "None");

  const sportStats = useMemo(() => {
    const stats = {};
    users.forEach((u) => {
      if (u.sports?.length) {
        u.sports.forEach((s) => {
          stats[s] = (stats[s] || 0) + 1;
        });
      } else {
        stats["others"] = (stats["others"] || 0) + 1;
      }
    });
    return stats;
  }, [users]);

  const sportEntries = useMemo(
    () => Object.entries(sportStats).sort((a, b) => b[1] - a[1]),
    [sportStats]
  );

  const filteredUsers = useMemo(() => {
    if (selectedSport === "all") return users;
    if (selectedSport === "others") return users.filter((u) => !u.sports?.length);
    return users.filter((u) => u.sports?.includes(selectedSport));
  }, [users, selectedSport]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSport]);

  const handleAccept = async (id) => {
    setActionLoadingId(id);
    try {
      const updated = await dispatch(updateUserStatusThunk(id)).unwrap();
      toast.success(`${updated.firstName} ${updated.lastName} accepted`);
    } catch (err) {
      toast.error(err || "Failed to update status");
    }
    setActionLoadingId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    setActionLoadingId(id);
    try {
      await dispatch(deleteUserThunk(id)).unwrap();
      toast.success("User deleted successfully");
    } catch (err) {
      toast.error(err || "Failed to delete");
    }
    setActionLoadingId(null);
  };

  const isRowLoading = (id) => actionLoadingId === id;

  // ---------- CSV export helpers ----------
  const escapeCsvValue = (val) => {
    if (val === null || val === undefined) return "";
    const s = String(val);
    // If contains comma, quote or newline, wrap in quotes and escape inner quotes
    if (/[",\n\r]/.test(s)) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  /**
   * Exports the entire filteredUsers array (not paginated) as CSV.
   * Fields exported: _id, firstName, lastName, rollNumber, year, branch,
   * sports (joined), gender, whatsappNumber, contactNumber, url, status
   */
  const exportFilteredToCSV = () => {
    try {
      if (!filteredUsers || filteredUsers.length === 0) {
        toast.error("No users to export for the selected filter.");
        return;
      }

      const headers = [
        "id",
        "firstName",
        "lastName",
        "rollNumber",
        "year",
        "branch",
        "sports",
        "gender",
        "whatsappNumber",
        "contactNumber",
        "url",
        "status",
      ];

      const rows = filteredUsers.map((u) => {
        const sports = Array.isArray(u.sports) ? u.sports.join("; ") : "";
        return [
          u._id ?? "",
          u.firstName ?? "",
          u.lastName ?? "",
          u.rollNumber ?? "",
          u.year ?? "",
          u.branch ?? "",
          sports,
          u.gender ?? "",
          u.whatsappNumber ?? "",
          u.contactNumber ?? "",
          u.url ?? "",
          u.status ?? "",
        ].map(escapeCsvValue);
      });

      // Construct CSV string, prepend BOM for Excel compatibility
      const bom = "\uFEFF";
      const csvContent =
        bom + [headers.map(escapeCsvValue).join(","), ...rows.map((r) => r.join(","))].join("\r\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `participants-${selectedSport || "all"}-${timestamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      toast.success(`Exported ${filteredUsers.length} records`);
    } catch (err) {
      console.error("CSV export error:", err);
      toast.error("Failed to export CSV");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white px-4 py-8">
      <div className="max-w-7xl mx-auto bg-gray-800/40 backdrop-blur-md rounded-2xl shadow-xl p-6 space-y-6 border border-gray-700">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-3xl font-bold">Participants</h1>
            <p className="text-sm text-gray-400">Manage all participants</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-300 text-right">
              <div>Total: <b>{users.length}</b></div>
              <div>Filter: <b className="text-blue-400">{selectedSport}</b></div>
            </div>

            {/* Export CSV button */}
            <button
              onClick={exportFilteredToCSV}
              disabled={!filteredUsers || filteredUsers.length === 0}
              className={`ml-4 px-4 py-2 rounded-lg font-semibold text-sm transition ${
                !filteredUsers || filteredUsers.length === 0
                  ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                  : "bg-sky-500 hover:bg-sky-400 text-black"
              }`}
              title="Export filtered participants to CSV"
            >
              Export CSV ({filteredUsers.length})
            </button>
          </div>
        </div>

        {/* SPORT FILTER */}
        {users.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold mb-2">Sports Distribution</h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <button
                onClick={() => setSelectedSport("all")}
                className={`p-3 rounded-xl border ${
                  selectedSport === "all"
                    ? "bg-blue-600 text-white border-blue-500"
                    : "border-gray-700 bg-gray-900 hover:border-gray-500"
                }`}
              >
                <p className="text-[10px] uppercase text-gray-300">All</p>
                <p className="text-xl font-bold">{users.length}</p>
                <p className="text-[10px] text-gray-500">participants</p>
              </button>

              {sportEntries.map(([sport, count]) => (
                <button
                  key={sport}
                  onClick={() => setSelectedSport(sport)}
                  className={`p-3 rounded-xl border ${
                    selectedSport === sport
                      ? "bg-blue-600 text-white border-blue-500"
                      : "border-gray-700 bg-gray-900 hover:border-gray-500"
                  }`}
                >
                  <p className="text-[10px] uppercase text-gray-300">{sport}</p>
                  <p className="text-xl font-bold">{count}</p>
                  <p className="text-[10px] text-gray-500">participants</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* DESKTOP TABLE */}
        <div className="hidden md:block overflow-x-auto rounded-xl">
          <table className="w-full text-sm border-collapse bg-gray-900/60 border border-gray-700 rounded-xl">
            <thead className="bg-gray-800/70 text-gray-300 uppercase text-xs">
              <tr>
                <th className="p-3 border-b">Name</th>
                <th className="p-3 border-b">Roll No.</th>
                <th className="p-3 border-b">Year</th>
                <th className="p-3 border-b">Branch</th>
                <th className="p-3 border-b">Sports</th>
                <th className="p-3 border-b">Gender</th>
                <th className="p-3 border-b">WhatsApp</th>
                <th className="p-3 border-b">Contact</th>
                <th className="p-3 border-b">URL</th>
                <th className="p-3 border-b">Status</th>
                <th className="p-3 border-b">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.map((user) => {
                const rowLoading = isRowLoading(user._id);

                return (
                  <tr key={user._id} className="hover:bg-gray-800/50">
                    <td className="p-3 border-b">{getFullName(user)}</td>
                    <td className="p-3 border-b">{user.rollNumber}</td>
                    <td className="p-3 border-b">{user.year}</td>
                    <td className="p-3 border-b">{user.branch}</td>
                    <td className="p-3 border-b">{formatSports(user.sports)}</td>
                    <td className="p-3 border-b">{user.gender}</td>
                    <td className="p-3 border-b">{user.whatsappNumber}</td>
                    <td className="p-3 border-b">{user.contactNumber}</td>

                    <td className="p-3 border-b">
                      {user.url ? (
                        <a href={user.url} target="_blank" rel="noreferrer" className="text-blue-400 underline">
                          URL
                        </a>
                      ) : "N/A"}
                    </td>

                    <td className="p-3 border-b">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        user.status === "accepted"
                          ? "text-green-300 bg-green-800/30"
                          : "text-yellow-300 bg-yellow-800/30"
                      }`}>
                        {user.status}
                      </span>
                    </td>

                    <td className="p-3 border-b space-x-2">
                      <button
                        disabled={rowLoading}
                        onClick={() => handleAccept(user._id)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          rowLoading
                            ? "bg-green-700/40"
                            : "bg-green-600 hover:bg-green-500"
                        }`}
                      >
                        {rowLoading ? "..." : "Accept"}
                      </button>

                      <button
                        disabled={rowLoading}
                        onClick={() => handleDelete(user._id)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          rowLoading
                            ? "bg-red-700/40"
                            : "bg-red-600 hover:bg-red-500"
                        }`}
                      >
                        {rowLoading ? "..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden space-y-4">
          {paginatedUsers.map((user) => {
            const rowLoading = isRowLoading(user._id);

            return (
              <div key={user._id} className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                <div className="text-lg font-bold">{getFullName(user)}</div>

                <div className="text-gray-400 text-sm">
                  <p>Roll: {user.rollNumber}</p>
                  <p>Year: {user.year}</p>
                  <p>Branch: {user.branch}</p>
                  <p>Sports: {formatSports(user.sports)}</p>
                  <p>Gender: {user.gender}</p>
                  <p>WhatsApp: {user.whatsappNumber}</p>
                  <p>Contact: {user.contactNumber}</p>
                  <p>
                    URL:{" "}
                    {user.url ? (
                      <a href={user.url} className="text-blue-400 underline" target="_blank" rel="noreferrer">
                        Open
                      </a>
                    ) : "N/A"}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      user.status === "accepted"
                        ? "bg-green-800/30 text-green-300"
                        : "bg-yellow-800/30 text-yellow-300"
                    }`}
                  >
                    {user.status}
                  </span>

                  <div className="flex gap-2">
                    <button
                      disabled={rowLoading}
                      onClick={() => handleAccept(user._id)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold ${
                        rowLoading
                          ? "bg-green-700/40"
                          : "bg-green-600 hover:bg-green-500"
                      }`}
                    >
                      {rowLoading ? "..." : "Accept"}
                    </button>

                    <button
                      disabled={rowLoading}
                      onClick={() => handleDelete(user._id)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold ${
                        rowLoading
                          ? "bg-red-700/40"
                          : "bg-red-600 hover:bg-red-500"
                      }`}
                    >
                      {rowLoading ? "..." : "Delete"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-4 mt-4">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className={`px-4 py-2 rounded-lg border text-sm ${
                currentPage === 1
                  ? "text-gray-500 border-gray-700"
                  : "hover:bg-gray-700"
              }`}
            >
              Prev
            </button>

            <span className="text-gray-300 text-sm">
              Page <b>{currentPage}</b> / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className={`px-4 py-2 rounded-lg border text-sm ${
                currentPage === totalPages
                  ? "text-gray-500 border-gray-700"
                  : "hover:bg-gray-700"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
