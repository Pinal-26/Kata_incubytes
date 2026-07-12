import { FUEL_TYPES, TRANSMISSION_TYPES, PRICE_RANGES } from "../services/utils/constants";

const SearchFilterBar = ({ filters, onFilterChange, onReset }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const handlePriceRangeChange = (e) => {
    const range = PRICE_RANGES[Number(e.target.value)];
    onFilterChange({ ...filters, minPrice: range.min, maxPrice: range.max });
  };

  const selectClasses =
    "rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-500";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row gap-3 md:items-center">
      <div className="relative flex-1">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search by brand or model..."
          className="w-full rounded-lg border border-slate-300 pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-500"
        />
      </div>

      <select
        name="fuelType"
        value={filters.fuelType}
        onChange={handleChange}
        className={selectClasses}
      >
        <option value="">All fuel types</option>
        {FUEL_TYPES.map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>

      <select
        name="transmission"
        value={filters.transmission}
        onChange={handleChange}
        className={selectClasses}
      >
        <option value="">All transmissions</option>
        {TRANSMISSION_TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <select onChange={handlePriceRangeChange} className={selectClasses} defaultValue={0}>
        {PRICE_RANGES.map((range, idx) => (
          <option key={range.label} value={idx}>
            {range.label}
          </option>
        ))}
      </select>

      <button
        onClick={onReset}
        className="text-sm font-medium text-slate-500 hover:text-slate-700 px-3 py-2.5 whitespace-nowrap"
      >
        Clear filters
      </button>
    </div>
  );
};

export default SearchFilterBar;