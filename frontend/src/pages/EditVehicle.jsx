import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import vehicleService from "../services/utils/vehicleService";
import { useToast } from "../context/ToastContext";
import VehicleForm from "../components/VehicleForm";
import LoadingSpinner from "../components/LoadingSpinner";

const EditVehicle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      setLoading(true);
      try {
        const data = await vehicleService.getById(id);
        setVehicle(data.vehicle || data);
      } catch (err) {
        setError(err.response?.data?.message || "Vehicle not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await vehicleService.update(id, values);
      toast.success(`${values.brand} ${values.model} updated.`);
      navigate("/admin");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update vehicle.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error || !vehicle) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-600 font-medium">{error || "Vehicle not found."}</p>
        <Link to="/admin" className="text-blue-600 text-sm font-medium hover:underline mt-2 inline-block">
          ← Back to admin dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div>
        <Link to="/admin" className="text-sm font-medium text-slate-500 hover:text-slate-700">
          ← Back to admin dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 mt-2">Edit Vehicle</h1>
        <p className="text-sm text-slate-500 mt-1">
          Update details for {vehicle.brand} {vehicle.model}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <VehicleForm
          initialValues={vehicle}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Save changes"
        />
      </div>
    </div>
  );
};

export default EditVehicle;