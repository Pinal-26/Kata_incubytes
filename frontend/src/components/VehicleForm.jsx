import { useState } from "react";
import FormInput from "./FormInput";
import { FUEL_TYPES, TRANSMISSION_TYPES } from "../services/utils/constants";
import { validateVehicleForm, hasErrors } from "../services/utils/validation";

const VehicleForm = ({ initialValues, onSubmit, submitLabel = "Save vehicle", submitting }) => {
  const [values, setValues] = useState(
    initialValues || {
      brand: "",
      model: "",
      year: new Date().getFullYear(),
      price: "",
      fuelType: "",
      transmission: "",
      quantity: "",
      imageUrl: "",
      description: "",
    }
  );
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateVehicleForm(values);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) return;

    onSubmit({
      ...values,
      year: Number(values.year),
      price: Number(values.price),
      quantity: Number(values.quantity),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Brand"
          name="brand"
          value={values.brand}
          onChange={handleChange}
          error={errors.brand}
          placeholder="Toyota"
        />
        <FormInput
          label="Model"
          name="model"
          value={values.model}
          onChange={handleChange}
          error={errors.model}
          placeholder="Camry"
        />
        <FormInput
          label="Year"
          name="year"
          type="number"
          value={values.year}
          onChange={handleChange}
          error={errors.year}
        />
        <FormInput
          label="Price (USD)"
          name="price"
          type="number"
          value={values.price}
          onChange={handleChange}
          error={errors.price}
          placeholder="25000"
        />
        <FormInput
          label="Fuel type"
          name="fuelType"
          as="select"
          options={FUEL_TYPES}
          value={values.fuelType}
          onChange={handleChange}
          error={errors.fuelType}
        />
        <FormInput
          label="Transmission"
          name="transmission"
          as="select"
          options={TRANSMISSION_TYPES}
          value={values.transmission}
          onChange={handleChange}
          error={errors.transmission}
        />
        <FormInput
          label="Quantity in stock"
          name="quantity"
          type="number"
          value={values.quantity}
          onChange={handleChange}
          error={errors.quantity}
          placeholder="5"
        />
        <FormInput
          label="Image URL"
          name="imageUrl"
          value={values.imageUrl}
          onChange={handleChange}
          error={errors.imageUrl}
          placeholder="https://..."
        />
      </div>

      <FormInput
        label="Description (optional)"
        name="description"
        as="textarea"
        value={values.description}
        onChange={handleChange}
        error={errors.description}
        placeholder="Notable features, condition, trim details..."
      />

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 w-full sm:w-auto self-start rounded-lg bg-blue-600 text-white font-medium px-6 py-2.5 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default VehicleForm;