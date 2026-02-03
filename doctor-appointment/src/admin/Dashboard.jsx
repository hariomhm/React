import { useEffect, useState } from "react";
import {
  databases,
  DATABASE_ID,
  APPOINTMENTS_COLLECTION,
} from "../appwrite/config";
import { Query } from "appwrite";

function StatCard({ title, value }) {
  return (
    <div className="card p-6">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    today: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        APPOINTMENTS_COLLECTION
      );

      const appointments = response.documents;

      const todayDate = new Date().toISOString().split("T")[0];

      setStats({
        total: appointments.length,
        pending: appointments.filter(a => a.status === "pending").length,
        approved: appointments.filter(a => a.status === "approved").length,
        rejected: appointments.filter(a => a.status === "rejected").length,
        today: appointments.filter(a => a.date === todayDate).length,
      });
    } catch (error) {
      console.error("Failed to load dashboard stats", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-6 animate-pulse h-28 bg-gray-200" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Appointments" value={stats.total} />
        <StatCard title="Pending Appointments" value={stats.pending} />
        <StatCard title="Approved Appointments" value={stats.approved} />
        <StatCard title="Rejected Appointments" value={stats.rejected} />
        <StatCard title="Today's Appointments" value={stats.today} />
      </div>
    </div>
  );
}
