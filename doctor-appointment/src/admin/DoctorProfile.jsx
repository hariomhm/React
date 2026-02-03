import { useEffect, useState } from "react";
import {
  account,
  databases,
  DATABASE_ID,
  DOCTORS_COLLECTION,
  CLINICS_COLLECTION,
} from "../appwrite/config";
import { Query } from "appwrite";

export default function DoctorProfile() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [doctorDocId, setDoctorDocId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    fees: "",
    clinicId: "",
    image: "",
  });

  const [clinics, setClinics] = useState([]);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    try {
      const user = await account.get();

      // Fetch clinics
      const clinicRes = await databases.listDocuments(
        DATABASE_ID,
        CLINICS_COLLECTION
      );
      setClinics(clinicRes.documents);

      // Fetch doctor profile (if exists)
      const doctorRes = await databases.listDocuments(
        DATABASE_ID,
        DOCTORS_COLLECTION,
        [Query.equal("userId", user.$id)]
      );

      if (doctorRes.documents.length > 0) {
        const doc = doctorRes.documents[0];
        setDoctorDocId(doc.$id);

        setForm({
          name: doc.name || "",
          specialization: doc.specialization || "",
          fees: doc.fees || "",
          clinicId: doc.clinicId || "",
          image: doc.image || "",
        });
      }
    } catch (error) {
      console.error("Failed to load doctor profile", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = async () => {
    if (!form.name || !form.specialization || !form.fees) {
      alert("Please fill all required fields");
      return;
    }

    setSaving(true);

    try {
      const user = await account.get();

      const payload = {
        userId: user.$id,
        name: form.name,
        specialization: form.specialization,
        fees: Number(form.fees),
        clinicId: form.clinicId,
        image: form.image,
      };

      if (doctorDocId) {
        // Update existing profile
        await databases.updateDocument(
          DATABASE_ID,
          DOCTORS_COLLECTION,
          doctorDocId,
          payload
        );
      } else {
        // Create new profile
        const doc = await databases.createDocument(
          DATABASE_ID,
          DOCTORS_COLLECTION,
          "unique()",
          payload
        );
        setDoctorDocId(doc.$id);
      }

      alert("Profile saved successfully");
    } catch (error) {
      console.error("Failed to save profile", error);
      alert("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="card p-6 animate-pulse h-64 bg-gray-200" />
    );
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Doctor Profile</h1>

      <div className="card p-6 space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="input"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          className="input"
          value={form.specialization}
          onChange={handleChange}
        />

        <input
          type="number"
          name="fees"
          placeholder="Consultation Fees (₹)"
          className="input"
          value={form.fees}
          onChange={handleChange}
        />

        <select
          name="clinicId"
          className="input"
          value={form.clinicId}
          onChange={handleChange}
        >
          <option value="">Select Clinic (optional)</option>
          {clinics.map((clinic) => (
            <option key={clinic.$id} value={clinic.$id}>
              {clinic.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="image"
          placeholder="Profile Image URL (optional)"
          className="input"
          value={form.image}
          onChange={handleChange}
        />

        <button
          onClick={saveProfile}
          disabled={saving}
          className="btn-primary w-full"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </div>
  );
}
