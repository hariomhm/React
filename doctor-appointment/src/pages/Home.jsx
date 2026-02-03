import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className="bg-bgPage dark:bg-gray-900">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-textPrimary dark:text-white leading-tight">
              Book Appointments with <br />
              Trusted Doctors
            </h1>

            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-md">
              Find verified doctors, check availability, and book appointments
              instantly — all in one place.
            </p>

            <div className="mt-6 flex gap-4">
              <button
                onClick={() => navigate("/doctors")}
                className="btn-primary"
              >
                Find Doctors
              </button>

              <button
                onClick={() => navigate("/history")}
                className="px-6 py-3 rounded-lg border border-borderLight dark:border-gray-700 text-textPrimary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                My Appointments
              </button>
            </div>
          </div>

          {/* Illustration */}
          <div className="hidden md:block">
            <img
              src="/doctor-illustration.png"
              alt="Doctor illustration"
              className="w-full max-w-md mx-auto"
            />
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white dark:bg-gray-800 py-14">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-center text-textPrimary dark:text-white mb-10">
              Why Choose Our Platform?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card p-6 text-center">
                <h3 className="font-semibold mb-2">
                  Verified Doctors
                </h3>
                <p className="text-sm text-gray-500">
                  All doctors are verified and approved by clinics.
                </p>
              </div>

              <div className="card p-6 text-center">
                <h3 className="font-semibold mb-2">
                  Easy Scheduling
                </h3>
                <p className="text-sm text-gray-500">
                  Book appointments in just a few clicks.
                </p>
              </div>

              <div className="card p-6 text-center">
                <h3 className="font-semibold mb-2">
                  Secure Records
                </h3>
                <p className="text-sm text-gray-500">
                  Your appointment history is safe and accessible anytime.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
