"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PosterDashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token || role !== "poster") router.push("/login");
  }, []);

  return (
    <div className="min-h-screen bg-black/[0.96] bg-grid-white/[0.02] text-white p-10">
      <h1 className="p-20  text-4xl text-center font-bold mb-6">Job Poster Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-700">
          <h2 className="text-2xl font-semibold mb-2">Create a Job Post</h2>
          <p className="text-neutral-400">
            Add title, description, reward & category.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-700">
          <h2 className="text-2xl font-semibold mb-2">Your Posted Jobs</h2>
          <p className="text-neutral-400">
            Track applications, submissions, approvals.
          </p>
        </div>
      </div>
    </div>
  );
}
