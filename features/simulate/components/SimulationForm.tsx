import { Controller, useForm } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";
import { ISimulatorFormData } from "../types";
import ParsedInput from "./ParsedInput";

interface SimulationFormProps {
  onsubmit: (data: ISimulatorFormData) => void;
}

export default function SimulationForm({ onsubmit }: SimulationFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ISimulatorFormData>();
  return (
    <form
      onSubmit={handleSubmit(onsubmit)}
      className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-sm space-y-5"
    >
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Monto Inicial
        </label>
        <Controller
          name="initialAmount"
          control={control}
          rules={{ required: "Este campo es obligatorio" }}
          render={({ field }) => (
            <ParsedInput value={field.value} onChange={field.onChange} />
          )}
        />
        {errors.initialAmount && (
          <div className="mt-1 text-sm text-red-500">
            <ErrorMessage message={errors.initialAmount.message} />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Contribución mensual
        </label>
        <Controller
          name="monthlyContribution"
          control={control}
          rules={{ required: "Este campo es obligatorio" }}
          render={({ field }) => (
            <ParsedInput value={field.value} onChange={field.onChange} />
          )}
        />
        {errors.monthlyContribution && (
          <div className="mt-1 text-sm text-red-500">
            <ErrorMessage message={errors.monthlyContribution.message} />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Meses
        </label>
        <input
          id="months"
          type="number"
          min={0}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          {...register("months", {
            required: "Este campo es obligatorio",
            valueAsNumber: true,
            min: { value: 1, message: "Debe ser al menos 1 mes" },
          })}
        />
        {errors.months && (
          <div className="mt-1 text-sm text-red-500">
            <ErrorMessage message={errors.months.message} />
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition font-medium"
      >
        Simular
      </button>
    </form>
  );
}
