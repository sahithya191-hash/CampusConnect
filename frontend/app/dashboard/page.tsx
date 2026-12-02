"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Complaint {
  _id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  status: string;
  createdAt: string;
}

export default function Dashboard() {
  const router = useRouter();

  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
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

    fetchComplaints();
  }, [router]);

  const pending = complaints.filter(
    (complaint) => complaint.status === "Pending"
  ).length;

  const resolved = complaints.filter(
    (complaint) => complaint.status === "Resolved"
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-violet-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-violet-800">
              Student Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Welcome back! Manage your campus complaints here.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-white text-violet-700 px-5 py-2 rounded-lg shadow hover:bg-violet-100"
          >
            Logout
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Total Complaints</p>
            <h2 className="text-3xl font-bold text-violet-700 mt-2">
              {complaints.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Pending Complaints</p>
            <h2 className="text-3xl font-bold text-orange-500 mt-2">
              {pending}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Resolved Complaints</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {resolved}
            </h2>
          </div>
        </div>

        {/* Submit Complaint */}
        <div className="bg-gradient-to-r from-violet-700 to-purple-500 p-8 rounded-2xl text-white mb-10">
          <h2 className="text-2xl font-bold mb-3">
            Have a campus issue?
          </h2>

          <p className="text-purple-100 mb-6">
            Report problems with classrooms, hostels or campus facilities.
          </p>

          <Link
            href="/complaints"
            className="inline-block bg-white text-violet-700 px-6 py-3 rounded-lg font-semibold hover:bg-violet-100"
          >
            + Submit Complaint
          </Link>
        </div>

        {/* Recent Complaints */}
        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="text-xl font-bold text-violet-900 mb-5">
            Recent Complaints
          </h2>

          {loading ? (
            <p className="text-center py-10 text-gray-500">
              Loading complaints...
            </p>
          ) : error ? (
            <p className="text-center py-10 text-red-600">
              {error}
            </p>
          ) : complaints.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <p className="text-4xl mb-3">📋</p>
              <p>No complaints submitted yet.</p>
              <p className="text-sm mt-2">
                Your submitted complaints will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {complaints.map((complaint) => (
                <div
                  key={complaint._id}
                  className="border border-violet-100 rounded-lg p-5"
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
                    <div>
                      <h3 className="font-semibold text-lg text-violet-900">
                        {complaint.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {complaint.category} • {complaint.location}
                      </p>
                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-medium w-fit ${
                        complaint.status === "Resolved"
                          ? "bg-green-100 text-green-700"
                          : complaint.status === "In Progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {complaint.status}
                    </span>
                  </div>

                  <p className="text-gray-600 mt-3">
                    {complaint.description}
                  </p>

                  <p className="text-xs text-gray-400 mt-3">
                    Submitted:{" "}
                    {new Date(complaint.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}