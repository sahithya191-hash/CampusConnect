"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Complaint {
  _id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  status: "Pending" | "In Progress" | "Resolved";
  createdAt: string;
  student: {
    name: string;
    email: string;
  };
}

export default function AdminDashboard() {
  const router = useRouter();

  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const response = await fetch(
        "https://campusconnect-z996.onrender.com/api/complaints",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load complaints");
      }

      setComplaints(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `https://campusconnect-z996.onrender.com/api/complaints/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status");
      }

      setComplaints((previous) =>
        previous.map((complaint) =>
          complaint._id === id
            ? { ...complaint, status: data.complaint.status }
            : complaint
        )
      );

      alert("Complaint status updated successfully!");
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong"
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const filteredComplaints =
    filter === "All"
      ? complaints
      : complaints.filter((c) => c.status === filter);

  return (
    <main className="min-h-screen bg-violet-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-violet-800">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-slate-600">
              Manage and monitor student complaints.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-white px-5 py-3 text-violet-700 shadow-sm hover:bg-violet-100"
          >
            Logout
          </button>
        </div>

        {/* Statistics */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-slate-500">Total Complaints</p>
            <h2 className="mt-2 text-3xl font-bold text-violet-700">
              {complaints.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-slate-500">Pending Complaints</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {pending}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-slate-500">Resolved Complaints</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {resolved}
            </h2>
          </div>
        </div>

        {/* Complaints Section */}
        <section className="mt-10 rounded-2xl bg-white p-7 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-violet-800">
              Manage Complaints
            </h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 outline-none focus:border-violet-500"
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
          </div>

          <div className="mt-8 overflow-x-auto">
            {loading ? (
              <p className="py-12 text-center text-slate-500">
                Loading complaints...
              </p>
            ) : error ? (
              <p className="py-12 text-center text-red-600">
                {error}
              </p>
            ) : filteredComplaints.length === 0 ? (
              <p className="py-12 text-center text-slate-500">
                No complaints available.
              </p>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b bg-violet-50 text-slate-600">
                    <th className="p-4">Complaint</th>
                    <th className="p-4">Student</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredComplaints.map((complaint) => (
                    <tr
                      key={complaint._id}
                      className="border-b border-slate-100"
                    >
                      <td className="p-4">
                        <p className="font-semibold text-violet-900">
                          {complaint.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {complaint.description}
                        </p>
                      </td>

                      <td className="p-4 text-sm text-slate-600">
                        {complaint.student?.name || "Student"}
                      </td>

                      <td className="p-4 text-slate-600">
                        {complaint.category}
                      </td>

                      <td className="p-4 text-slate-600">
                        {complaint.location}
                      </td>

                      <td className="p-4">
                        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
                          {complaint.status}
                        </span>
                      </td>

                      <td className="p-4">
                        <select
                          value={complaint.status}
                          onChange={(e) =>
                            updateStatus(
                              complaint._id,
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-slate-300 p-2 text-sm outline-none focus:border-violet-500"
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

      </div>
    </main>
  );
}