"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Complaints() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://campusconnect-z996.onrender.com/api/complaints",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            category,
            location,
            description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit complaint");
      }

      alert("Complaint submitted successfully!");

      setTitle("");
      setCategory("");
      setLocation("");
      setDescription("");

      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-violet-50 px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/dashboard"
          className="text-violet-700 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-violet-800">
          Submit a Complaint
        </h1>

        <p className="mt-2 text-slate-600">
          Tell us about the issue you're facing on campus.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-2xl bg-white p-8 shadow-sm"
        >
          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Complaint Title
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter complaint title"
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Category
            </label>
            <select
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-violet-500"
            >
              <option value="">Select category</option>
              <option>Hostel</option>
              <option>Classroom</option>
              <option>Transport</option>
              <option>Library</option>
              <option>Wi-Fi / Internet</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Location
            </label>
            <input
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location"
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Description
            </label>
            <textarea
              required
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your problem..."
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-violet-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-violet-700 py-3 font-semibold text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </div>
    </main>
  );
}