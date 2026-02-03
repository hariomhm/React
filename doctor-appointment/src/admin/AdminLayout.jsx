import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { account } from "../appwrite/config";

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await account.deleteSession("current");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg font-medium ${
      isActive
        ? "bg-primary text-white"
        : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
    }`;

  return (
    <div className="min-h-screen flex bg-bgPage dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-borderLight dark:border-gray-700 p-6">
        <h2 className="text-xl font-bold mb-8 text-textPrimary dark:text-white">
          Doctor Panel
        </h2>

        <nav className="space-y-2">
          <NavLink to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/admin/appointments" className={linkClass}>
            Appointments
          </NavLink>

          <NavLink to="/admin/profile" className={linkClass}>
            Profile
          </NavLink>
        </nav>

        <button
          onClick={logout}
          className="mt-10 w-full px-4 py-2 rounded-lg text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900 dark:text-red-200"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
