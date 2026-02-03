import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  account,
  databases,
  DATABASE_ID,
  ROLES_COLLECTION,
} from "../appwrite/config";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "patient", // default
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidName = (name) => {
    return name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name.trim());
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
    return strength;
  };

  const validateField = (name, value) => {
    const errors = { ...fieldErrors };

    switch (name) {
      case "name":
        if (!value.trim()) {
          errors.name = "Full name is required";
        } else if (!isValidName(value)) {
          errors.name = "Name must be at least 2 characters and contain only letters";
        } else {
          delete errors.name;
        }
        break;
      case "email":
        if (!value.trim()) {
          errors.email = "Email is required";
        } else if (!isValidEmail(value)) {
          errors.email = "Please enter a valid email address";
        } else {
          delete errors.email;
        }
        break;
      case "password":
        if (!value) {
          errors.password = "Password is required";
        } else if (value.length < 8) {
          errors.password = "Password must be at least 8 characters";
        } else if (!/[A-Z]/.test(value)) {
          errors.password = "Password must contain an uppercase letter";
        } else if (!/[a-z]/.test(value)) {
          errors.password = "Password must contain a lowercase letter";
        } else if (!/[0-9]/.test(value)) {
          errors.password = "Password must contain a number";
        } else if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) {
          errors.password = "Password must contain a special character";
        } else {
          delete errors.password;
        }
        break;
      case "confirmPassword":
        if (!value) {
          errors.confirmPassword = "Please confirm your password";
        } else if (value !== form.password) {
          errors.confirmPassword = "Passwords do not match";
        } else {
          delete errors.confirmPassword;
        }
        break;
      default:
        break;
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue = name === "password" || name === "confirmPassword" ? value : value.trim();
    setForm({
      ...form,
      [name]: sanitizedValue,
    });

    if (name === "password") {
      setPasswordStrength(calculatePasswordStrength(sanitizedValue));
    }

    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    // Validate all fields
    Object.keys(form).forEach(field => {
      if (!validateField(field, form[field])) {
        isValid = false;
      }
    });

    return isValid;
  };

  const register = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Create Appwrite user
      const user = await account.create(
        "unique()",
        form.email,
        form.password,
        form.name
      );

      // 2️⃣ Create login session
      await account.createEmailSession(
        form.email,
        form.password
      );

      // 3️⃣ Store user role
      await databases.createDocument(
        DATABASE_ID,
        ROLES_COLLECTION,
        "unique()",
        {
          userId: user.$id,
          role: form.role,
        }
      );

      // 4️⃣ Redirect based on role
      if (form.role === "doctor") {
        navigate("/admin/profile");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      let errorMessage = "Registration failed. Please try again.";
      if (err.code === 409) {
        errorMessage = "An account with this email already exists.";
      } else if (err.code === 400) {
        errorMessage = "Invalid input. Please check your details.";
      } else if (err.message) {
        errorMessage = err.message;
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bgPage dark:bg-gray-900">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold mb-2 text-textPrimary dark:text-white">
          Create Account
        </h1>

        <p className="text-sm text-gray-500 mb-6">
          Register to book appointments
        </p>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-100 px-3 py-2 rounded">
            {error}
          </div>
        )}

        {passwordErrors.length > 0 && (
          <div className="mb-4 text-sm text-amber-700 bg-amber-50 px-3 py-2 rounded border border-amber-200">
            <p className="font-semibold mb-1">Password requirements:</p>
            <ul className="list-disc list-inside space-y-1">
              {passwordErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={register} className="space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-textPrimary dark:text-white mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              className={`input ${fieldErrors.name && touched.name ? "border-red-500 focus:ring-red-500" : ""}`}
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={fieldErrors.name ? "name-error" : undefined}
              aria-invalid={fieldErrors.name ? "true" : "false"}
              required
            />
            {fieldErrors.name && touched.name && (
              <p id="name-error" className="text-xs text-red-600 mt-1" role="alert">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-textPrimary dark:text-white mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              className={`input ${fieldErrors.email && touched.email ? "border-red-500 focus:ring-red-500" : ""}`}
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              aria-invalid={fieldErrors.email ? "true" : "false"}
              required
            />
            {fieldErrors.email && touched.email && (
              <p id="email-error" className="text-xs text-red-600 mt-1" role="alert">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-textPrimary dark:text-white mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Create a strong password"
              className={`input ${fieldErrors.password && touched.password ? "border-red-500 focus:ring-red-500" : ""}`}
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={fieldErrors.password ? "password-error" : "password-strength"}
              aria-invalid={fieldErrors.password ? "true" : "false"}
              required
            />
            {form.password && (
              <div className="mt-2">
                <div className="flex items-center space-x-1 mb-1">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        passwordStrength <= 2 ? "bg-red-500" :
                        passwordStrength <= 3 ? "bg-yellow-500" :
                        passwordStrength <= 4 ? "bg-blue-500" : "bg-green-500"
                      }`}
                      style={{ width: `${(passwordStrength / 5) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {passwordStrength <= 2 ? "Weak" :
                     passwordStrength <= 3 ? "Fair" :
                     passwordStrength <= 4 ? "Good" : "Strong"}
                  </span>
                </div>
              </div>
            )}
            {fieldErrors.password && touched.password && (
              <p id="password-error" className="text-xs text-red-600 mt-1" role="alert">
                {fieldErrors.password}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-textPrimary dark:text-white mb-1">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              className={`input ${fieldErrors.confirmPassword && touched.confirmPassword ? "border-red-500 focus:ring-red-500" : ""}`}
              value={form.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby={fieldErrors.confirmPassword ? "confirmPassword-error" : undefined}
              aria-invalid={fieldErrors.confirmPassword ? "true" : "false"}
              required
            />
            {fieldErrors.confirmPassword && touched.confirmPassword && (
              <p id="confirmPassword-error" className="text-xs text-red-600 mt-1" role="alert">
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>

          {/* Role Selection */}
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-textPrimary dark:text-white mb-1">
              Account Type
            </label>
            <select
              id="role"
              name="role"
              className="input"
              value={form.role}
              onChange={handleChange}
              aria-describedby="role-description"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
            <p id="role-description" className="text-xs text-gray-500 mt-1">
              Select your role in the system
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || Object.keys(fieldErrors).length > 0}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            aria-describedby={loading ? "loading-status" : undefined}
          >
            {loading ? (
              <>
                <span id="loading-status" className="sr-only">Creating account...</span>
                <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating account...
              </>
            ) : (
              "Register"
            )}
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
