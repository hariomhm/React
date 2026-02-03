import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  databases,
  DATABASE_ID,
  DOCTORS_COLLECTION,
} from "../appwrite/config";
import Navbar from "../components/Navbar";

export default function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctor();
    // eslint-disable-next-line
  }, [id]);

  const fetchDoctor = async () => {
    try {
      const res = await databases.getDocument(
        DATABASE_ID,
        DOCTORS_COLLECTION,
        id
      );
      setDoctor(res);
    } catch (error) {
      console.error("Failed to fetch doctor details", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="card p-6 animate-pulse h-80 bg-gray-200" />
        </div>
      </>
    );
  }

  if (!doctor) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-10">
          <p className="text-gray-500">Doctor not found.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="bg-bgPage dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="card p-6 flex flex-col md:flex-row gap-8">
            {/* Doctor Image */}
            <img
              src={
                doctor.image ||
                "https://via.placeholder.com/300x300?text=Doctor"
              }
              alt={doctor.name}
              className="w-full md:w-64 h-64 object-cover rounded-xl"
            />

            {/* Doctor Info */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-textPrimary dark:text-white">
                {doctor.name}
              </h1>

              <p className="mt-1 text-gray-500">
                {doctor.specialization}
              </p>

              <p className="mt-4 text-lg font-semibold text-primary">
                Consultation Fee: ₹{doctor.fees}
              </p>

              {doctor.clinicId && (
                <p className="mt-2 text-sm text-gray-500">
                  Clinic ID: {doctor.clinicId}
                </p>
              )}

              <button
                onClick={() => navigate(`/book/${doctor.$id}`)}
                className="btn-primary mt-6"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
