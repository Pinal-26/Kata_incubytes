import { useState, useEffect, useMemo } from "react";
import vehicleService from "../services/utils/vehicleService";
import { useToast } from "../context/ToastContext";
import VehicleCard from "../components/VehicleCard";
import SearchFilterBar from "../components/SearchFilterBar";
import LoadingSpinner from "../components/LoadingSpinner";

const initialFilters = {
  search: "",
  fuelType: "",
  transmission: "",
  minPrice: "",
  maxPrice: "",
};

const Dashboard = () => {
  const { toast } = useToast();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await vehicleService.getAll();
        setVehicles(Array.isArray(data) ? data : data.vehicles || []);
      } catch (err) {
        const message =
          err.response?.data?.message || "Failed to load vehicles. Please try again.";
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, [toast]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      const search = filters.search.trim().toLowerCase();
      const matchesSearch =
        !search ||
        v.brand?.toLowerCase().includes(search) ||
        v.model?.toLowerCase().includes(search);

      const matchesFuel = !filters.fuelType || v.fuelType === filters.fuelType;
      const matchesTransmission =
        !filters.transmission || v.transmission === filters.transmission;

      const matchesMinPrice = filters.minPrice === "" || v.price >= filters.minPrice;
      const matchesMaxPrice = filters.maxPrice === "" || v.price <= filters.maxPrice;

      return (
        matchesSearch &&
        matchesFuel &&
        matchesTransmission &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    });
  }, [vehicles, filters]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Vehicle Inventory</h1>
        <p className="text-sm text-slate-500 mt-1">
          Browse our full lineup of available vehicles
        </p>
      </div>

      <SearchFilterBar
        filters={filters}
        onFilterChange={setFilters}
        onReset={() => setFilters(initialFilters)}
      />

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="text-center py-16 text-slate-500">{error}</div>
      ) : filteredVehicles.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-500 font-medium">No vehicles match your search</p>
          <p className="text-sm text-slate-400 mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle._id || vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;