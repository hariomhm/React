import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  databases,
  DATABASE_ID,
  DOCTORS_COLLECTION,
} from "../appwrite/config";
import Navbar from "../components/Navbar";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await databases.listDocuments(
        DATABASE_ID,
        DOCTORS_COLLECTION
      );
      setDoctors(res.documents);
    } catch (error) {
      console.error("Failed to fetch doctors", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="bg-bgPage dark:bg-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-2xl font-bold mb-6 text-textPrimary dark:text-white">
            Available Doctors
          </h1>

          {/* Loading state */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="card p-5 h-64 animate-pulse bg-gray-200"
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && doctors.length === 0 && (
            <p className="text-gray-500">
              No doctors available at the moment.
            </p>
          )}

          {/* Doctors list */}
          {!loading && doctors.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <div
                  key={doctor.$id}
                  className="card p-5 flex flex-col"
                >
                  <img
                    src={
                      doctor.image ||
                      "https://via.placeholder.com/300x200?text=Doctor"
                    }
                    alt={doctor.name}
                    className="h-40 w-full object-cover rounded-lg"
                  />

                  <h3 className="mt-4 font-semibold text-lg text-textPrimary dark:text-white">
                    {doctor.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {doctor.specialization}
                  </p>

                  <p className="mt-2 font-medium text-primary">
                    ₹{doctor.fees}
                  </p>

                  <button
                    onClick={() =>
                      navigate(`/doctor/${doctor.$id}`)
                    }
                    className="btn-primary mt-auto"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
