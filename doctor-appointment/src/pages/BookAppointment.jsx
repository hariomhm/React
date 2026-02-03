import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  account,
  databases,
  DATABASE_ID,
  TIME_SLOTS_COLLECTION,
  APPOINTMENTS_COLLECTION,
} from "../appwrite/config";
import { Query } from "appwrite";
import Navbar from "../components/Navbar";

export default function BookAppointment() {
  const { id: doctorId } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch available slots when date changes
  useEffect(() => {
    if (date) fetchSlots();
    // eslint-disable-next-line
  }, [date]);

  const fetchSlots = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await databases.listDocuments(
        DATABASE_ID,
        TIME_SLOTS_COLLECTION,
        [
          Query.equal("doctorId", doctorId),
          Query.equal("date", date),
          Query.equal("isBooked", false),
        ]
      );

      setSlots(res.documents);
    } catch (err) {
      console.error(err);
      setError("Failed to load time slots");
    } finally {
      setLoading(false);
    }
  };

  const bookAppointment = async () => {
    if (!date || !selectedSlot) {
      setError("Please select date and time slot");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const user = await account.get();

      // 1️⃣ Create appointment
      await databases.createDocument(
        DATABASE_ID,
        APPOINTMENTS_COLLECTION,
        "unique()",
        {
          doctorId,
          userId: user.$id,
          date,
          time: selectedSlot.time,
          status: "pending",
        }
      );

      // 2️⃣ Mark slot as booked
      await databases.updateDocument(
        DATABASE_ID,
        TIME_SLOTS_COLLECTION,
        selectedSlot.$id,
        { isBooked: true }
      );

      navigate("/history");
    } catch (err) {
      console.error(err);
      setError("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="bg-bgPage dark:bg-gray-900 min-h-screen">
        <div className="max-w-xl mx-auto px-6 py-10">
          <h1 className="text-2xl font-bold mb-6 text-textPrimary dark:text-white">
            Book Appointment
          </h1>

          <div className="card p-6 space-y-5">
            {/* Date Picker */}
            <div>
              <label className="text-sm font-medium block mb-1">
                Select Date
              </label>
              <input
                type="date"
                className="input"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setSelectedSlot(null);
                }}
              />
            </div>

            {/* Time Slots */}
            {loading && (
              <div className="grid grid-cols-3 gap-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-10 bg-gray-200 animate-pulse rounded-lg"
                  />
                ))}
              </div>
            )}

            {!loading && date && slots.length === 0 && (
              <p className="text-sm text-gray-500">
                No available slots for this date.
              </p>
            )}

            {!loading && slots.length > 0 && (
              <div>
                <label className="text-sm font-medium block mb-2">
                  Select Time Slot
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {slots.map((slot) => (
                    <button
                      key={slot.$id}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border
                        ${
                          selectedSlot?.$id === slot.$id
                            ? "bg-primary text-white border-primary"
                            : "border-borderLight dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            {/* Confirm Button */}
            <button
              onClick={bookAppointment}
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? "Booking..." : "Confirm Appointment"}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
