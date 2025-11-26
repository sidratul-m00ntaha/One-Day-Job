"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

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

      const exists = users.find(
        (u: any) =>
          u.username === form.username || u.email === form.email
      );

      if (exists) {
        alert("User already registered!");
        return;
      }

      users.push(form);

      localStorage.setItem("users", JSON.stringify(users));

      alert("Signup successful!");
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-neutral-900 shadow-lg rounded-2xl p-8 w-80 flex flex-col space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Create Account</h1>

        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className="p-2 border rounded-md dark:bg-neutral-800 dark:border-neutral-700"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="p-2 border rounded-md dark:bg-neutral-800 dark:border-neutral-700"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="p-2 border rounded-md dark:bg-neutral-800 dark:border-neutral-700"
          required
        />

        <select
          name="role"
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
          className="p-2 border rounded-md dark:bg-neutral-800 dark:border-neutral-700"
          required
        >
          <option value="">Select Role</option>
          <option value="poster">Job Poster</option>
          <option value="doer">Job Doer</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white rounded-md py-2 font-medium transition"
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>

        <p className="text-sm text-center">
          Already have an account?
          <span
            onClick={() => router.push("/login")}
            className="text-green-600 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
