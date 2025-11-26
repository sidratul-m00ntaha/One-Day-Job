"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const usersJSON = localStorage.getItem("users");
    const users = usersJSON ? JSON.parse(usersJSON) : [];

    const user = users.find(
      (u: any) =>
        u.username === form.username &&
        u.password === form.password
    );

    if (!user) {
      alert("Invalid username or password!");
      return;
    }

    // Save login session
    localStorage.setItem("token", "mock-token");
    localStorage.setItem("role", user.role);

    // Redirect based on role
    if (user.role === "poster") router.push("/dashboard/poster");
    else if (user.role === "doer") router.push("/dashboard/doer");
    else router.push("/login");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-black/[0.96] bg-grid-white/[0.02]">
      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 shadow-lg rounded-2xl p-8 w-80 flex flex-col space-y-4 border border-neutral-700"
      >
        <h1 className="text-2xl font-bold text-center text-white">Login</h1>

        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className="p-2 rounded-md bg-neutral-800 border border-neutral-700 text-white"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="p-2 rounded-md bg-neutral-800 border border-neutral-700 text-white"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white rounded-md py-2 font-medium transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
