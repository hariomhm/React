import { useEffect, useState } from "react";
import {
  account,
  databases,
  DATABASE_ID,
  APPOINTMENTS_COLLECTION,
  DOCTORS_COLLECTION,
} from "../appwrite/config";
import { Query } from "appwrite";

export default function History() {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const user = await account.get();

      // Fetch user's appointments
      const res = await databases.listDocuments(
        DATABASE_ID,
        APPOINTMENTS_COLLECTION,
        [
          Query.equal("userId", user.$id),
          Query.orderDesc("$createdAt"),
        ]
      );

      const apps = res.documents;

      // Fetch doctor details (name lookup)
      const doctorIds = [...new Set(apps.map(a => a.doctorId))];

      let doctorsMap = {};
      if (doctorIds.length > 0) {
        const doctorsRes = await databases.listDocuments(
          DATABASE_ID,
          DOCTORS_COLLECTION,
          [Query.equal("$id", doctorIds)]
        );

        doctorsRes.documents.forEach(doc => {
          doctorsMap[doc.$id] = doc.name;
        });
      }

      // Merge doctor names
      const finalData = apps.map(a => ({
        ...a,
        doctorName: doctorsMap[a.doctorId] || "Doctor",
      }));

      setAppointments(finalData);
    } catch (error) {
      console.error("Failed to load appointment history", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-20 bg-gray-200 animate-pulse rounded-xl"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">My Appointments</h1>

      {appointments.length === 0 ? (
        <p className="text-gray-500">
          You have no appointments yet.
        </p>
      ) : (
        <div className="space-y-4">
          {appointments.map(app => (
            <div
              key={app.$id}
              className="card p-5 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">
                  {app.doctorName}
                </p>
                <p className="text-sm text-gray-500">
                  {app.date} at {app.time}
                </p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize
                  ${
                    app.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : app.status === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
              >
                {app.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
