import { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  APPOINTMENTS_COLLECTION,
} from "../appwrite/config";
import { Query } from "appwrite";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await databases.listDocuments(
        DATABASE_ID,
        APPOINTMENTS_COLLECTION,
        [
          Query.orderDesc("$createdAt"),
        ]
      );

      setAppointments(res.documents);
    } catch (error) {
      console.error("Failed to fetch appointments", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (appointmentId, status) => {
    try {
      await databases.updateDocument(
        DATABASE_ID,
        APPOINTMENTS_COLLECTION,
        appointmentId,
        { status }
      );

      setAppointments(prev =>
        prev.map(app =>
          app.$id === appointmentId
            ? { ...app, status }
            : app
        )
      );
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-16 bg-gray-200 animate-pulse rounded-lg"
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Appointments</h1>

      {appointments.length === 0 ? (
        <p className="text-gray-500">No appointments found.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left">Patient ID</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Time</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map(app => (
                <tr key={app.$id} className="border-t">
                  <td className="px-4 py-3">
                    {app.userId}
                  </td>

                  <td className="px-4 py-3">
                    {app.date}
                  </td>

                  <td className="px-4 py-3">
                    {app.time}
                  </td>

                  <td className="px-4 py-3 capitalize">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium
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
                  </td>

                  <td className="px-4 py-3 space-x-2">
                    {app.status === "pending" && (
                      <>
                        <button
                          onClick={() =>
                            updateStatus(app.$id, "approved")
                          }
                          className="px-3 py-1 bg-green-600 text-white rounded-md text-xs"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(app.$id, "rejected")
                          }
                          className="px-3 py-1 bg-red-600 text-white rounded-md text-xs"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
