import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import vehicleService from "../services/utils/vehicleService";
import { useToast } from "../context/ToastContext";
import LoadingSpinner from "../components/LoadingSpinner";
import ConfirmDialog from "../components/ConfirmDialog";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    price
  );

const AdminDashboard = () => {
  const { toast } = useToast();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const data = await vehicleService.getAll();
      setVehicles(Array.isArray(data) ? data : data.vehicles || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load vehicles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchVehicles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await vehicleService.remove(deleteTarget._id || deleteTarget.id);
      toast.success(`${deleteTarget.brand} ${deleteTarget.model} was removed.`);
      setVehicles((prev) =>
        prev.filter((v) => (v._id || v.id) !== (deleteTarget._id || deleteTarget.id))
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete vehicle.");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Manage vehicle inventory</p>
        </div>
        <Link
          to="/admin/vehicles/add"
          className="rounded-lg bg-blue-600 text-white text-sm font-medium px-4 py-2.5 hover:bg-blue-700 transition-colors"
        >
          + Add vehicle
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : vehicles.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          No vehicles yet. Add your first vehicle to get started.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-400 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">Vehicle</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Fuel</th>
                <th className="px-4 py-3 font-medium">Transmission</th>
                <th className="px-4 py-3 font-medium">Qty</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => {
                const vid = v._id || v.id;
                return (
                  <tr key={vid} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-800">
                        {v.brand} {v.model}
                      </p>
                      <p className="text-xs text-slate-400">{v.year}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{formatPrice(v.price)}</td>
                    <td className="px-4 py-3 text-slate-600">{v.fuelType}</td>
                    <td className="px-4 py-3 text-slate-600">{v.transmission}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          Number(v.quantity) <= 0
                            ? "text-red-600 font-medium"
                            : "text-slate-600"
                        }
                      >
                        {v.quantity}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-3">
                        <Link
                          to={`/admin/vehicles/edit/${vid}`}
                          className="text-blue-600 font-medium hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => setDeleteTarget(v)}
                          className="text-red-600 font-medium hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete vehicle"
        message={
          deleteTarget
            ? `Are you sure you want to delete ${deleteTarget.brand} ${deleteTarget.model}? This cannot be undone.`
            : ""
        }
        confirmLabel={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default AdminDashboard;