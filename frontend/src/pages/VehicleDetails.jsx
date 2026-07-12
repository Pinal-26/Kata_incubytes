import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import vehicleService from "../services/utils/vehicleService";
import { useToast } from "../context/ToastContext";
import LoadingSpinner from "../components/LoadingSpinner";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    price
  );

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await vehicleService.getById(id);
        setVehicle(data.vehicle || data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Vehicle not found or could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  const handlePurchase = async () => {
    setPurchasing(true);
    try {
      await vehicleService.purchase(id);
      toast.success("Purchase successful! Our team will reach out shortly.");
      setVehicle((prev) => ({ ...prev, quantity: prev.quantity - 1 }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Purchase failed. Please try again.");
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error || !vehicle) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-600 font-medium">{error || "Vehicle not found."}</p>
        <Link to="/dashboard" className="text-blue-600 text-sm font-medium hover:underline mt-2 inline-block">
          ← Back to inventory
        </Link>
      </div>
    );
  }

  const { brand, model, year, price, fuelType, transmission, quantity, imageUrl, description } =
    vehicle;
  const outOfStock = Number(quantity) <= 0;

  return (
    <div className="flex flex-col gap-6">
      <button
        onClick={() => navigate(-1)}
        className="text-sm font-medium text-slate-500 hover:text-slate-700 w-fit"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-2xl border border-slate-200 p-6">
        <div className="rounded-xl overflow-hidden bg-slate-100 aspect-[16/10]">
          <img
            src={imageUrl}
            alt={`${brand} ${model}`}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://placehold.co/800x500?text=No+Image";
            }}
          />
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {brand} {model}
            </h1>
            <p className="text-sm text-slate-400 mt-1">{year} model</p>
          </div>

          <p className="text-3xl font-bold text-blue-600">{formatPrice(price)}</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-400">Fuel type</p>
              <p className="text-sm font-medium text-slate-800">{fuelType}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-400">Transmission</p>
              <p className="text-sm font-medium text-slate-800">{transmission}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-400">Available units</p>
              <p className="text-sm font-medium text-slate-800">{quantity}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-400">Status</p>
              <p className={`text-sm font-medium ${outOfStock ? "text-red-600" : "text-emerald-600"}`}>
                {outOfStock ? "Out of stock" : "In stock"}
              </p>
            </div>
          </div>

          {description && (
            <div>
              <p className="text-sm font-medium text-slate-700 mb-1">Description</p>
              <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
            </div>
          )}

          <button
            onClick={handlePurchase}
            disabled={outOfStock || purchasing}
            className="mt-auto w-full rounded-lg bg-blue-600 text-white font-medium py-3 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
          >
            {outOfStock ? "Out of stock" : purchasing ? "Processing..." : "Purchase vehicle"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;