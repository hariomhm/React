import { useNavigate } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  return (
    <div className="card p-5 flex flex-col">
      {/* Doctor Image */}
      <img
        src={
          doctor.image ||
          "https://via.placeholder.com/300x200?text=Doctor"
        }
        alt={doctor.name}
        className="h-40 w-full object-cover rounded-lg"
      />

      {/* Doctor Info */}
      <h3 className="mt-4 font-semibold text-lg text-textPrimary dark:text-white">
        {doctor.name}
      </h3>

      <p className="text-sm text-gray-500">
        {doctor.specialization}
      </p>

      <p className="mt-2 font-medium text-primary">
        ₹{doctor.fees}
      </p>

      {/* Action */}
      <button
        onClick={() => navigate(`/doctor/${doctor.$id}`)}
        className="btn-primary mt-auto"
      >
        View Details
      </button>
    </div>
  );
}
