const FormInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  as = "input",
  options = [],
  ...rest
}) => {
  const baseClasses =
    "w-full rounded-lg border px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-colors";
  const stateClasses = error
    ? "border-red-400 focus:ring-red-300"
    : "border-slate-300 focus:ring-blue-300 focus:border-blue-500";

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      {as === "select" ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`${baseClasses} ${stateClasses} bg-white`}
          {...rest}
        >
          <option value="">Select {label?.toLowerCase()}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${baseClasses} ${stateClasses} min-h-[100px] resize-y`}
          {...rest}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${baseClasses} ${stateClasses}`}
          {...rest}
        />
      )}

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default FormInput;