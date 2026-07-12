import { Link } from "react-router-dom";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);

const VehicleCard = ({ vehicle }) => {
  const { _id, id, brand, model, year, price, fuelType, transmission, quantity, imageUrl } = vehicle || {};
  const vehicleId = _id || id;
  const outOfStock = Number(quantity) <= 0;

  return (
    <Link
      to={`/vehicles/${vehicleId}`}
      className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="h-48 overflow-hidden rounded-3xl bg-slate-100 mb-4">
        <img
          src={imageUrl || "https://placehold.co/600x400?text=No+Image"}
          alt={`${brand} ${model}`}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/600x400?text=No+Image";
          }}
        />
      </div>
      <div className="space-y-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
            {brand} {model}
          </p>
          <h3 className="text-xl font-semibold text-slate-900">
            {year} • {fuelType} • {transmission}
          </h3>
        </div>
        <div className="flex items-center justify-between gap-3 text-slate-600">
          <span>{formatPrice(price)}</span>
          <span className={outOfStock ? "text-red-600" : "text-slate-700 font-medium"}>
            {outOfStock ? "Out of stock" : `${quantity} in stock`}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default VehicleCard;
