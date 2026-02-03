import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { account, databases, DATABASE_ID, ROLES_COLLECTION } from "../appwrite/config";
import { Query } from "appwrite";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleBlur = (e) => {
    setTouched({
      ...touched,
      [e.target.name]: true,
    });
  };

  const login = async (e) => {
    e.preventDefault();

    if (!isValidEmail(form.email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (form.password.length < 6) {
      setError("Please enter your password");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await account.createEmailSession(form.email, form.password);
      const user = await account.get();

      const roleRes = await databases.listDocuments(
        DATABASE_ID,
        ROLES_COLLECTION,
        [Query.equal("userId", user.$id)]
      );

      const role = roleRes.documents[0]?.role || "patient";
      navigate(role === "doctor" ? "/admin" : "/");
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-bgPage dark:bg-gray-900">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold mb-2 text-textPrimary dark:text-white">
          Login
        </h1>

        <p className="text-sm text-gray-500 mb-6">
          Sign in to continue
        </p>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-100 px-3 py-2 rounded">
            {error}
          </div>
        )}

        <form onSubmit={login} className="space-y-4">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              className={`input ${
                touched.email && !isValidEmail(form.email)
                  ? "border-red-500 focus:ring-red-500"
                  : ""
              }`}
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {touched.email && !isValidEmail(form.email) && form.email && (
              <p className="text-xs text-red-600 mt-1">Please enter a valid email</p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="input"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
          </div>

          <div className="flex justify-end text-sm">
            <Link to="/forgot-password" className="text-gray-500 hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-primary font-medium hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
