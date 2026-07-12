import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import vehicleService from "../services/utils/vehicleService";
import { useToast } from "../context/ToastContext";
import VehicleForm from "../components/VehicleForm";

const AddVehicle = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await vehicleService.create(values);
      toast.success(`${values.brand} ${values.model} added to inventory.`);
      navigate("/admin");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add vehicle.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div>
        <Link to="/admin" className="text-sm font-medium text-slate-500 hover:text-slate-700">
          ← Back to admin dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 mt-2">Add Vehicle</h1>
        <p className="text-sm text-slate-500 mt-1">Add a new vehicle to the inventory</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <VehicleForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Add vehicle" />
      </div>
    </div>
  );
};

export default AddVehicle;