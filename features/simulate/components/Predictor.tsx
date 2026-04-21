import { ISimulatorFormData } from "../types";
import { calculateInvestment } from "../utils/finantial";
import { formatCOP } from "../utils/formaters";

interface PredictorProps {
  interestRate: number;
  data: ISimulatorFormData;
}

export default function Predictor({ data, interestRate }: PredictorProps) {
  const investment = calculateInvestment({
    initialAmount: data.initialAmount,
    monthlyContribution: data.monthlyContribution,
    months: data.months,
    interestRate,
    interestType: "mensual",
  });

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Resultado de la simulación
      </h3>

      <div className="space-y-4">
        {/* Monto final */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Monto final</span>
          <span className="text-lg font-semibold text-gray-800">
            {formatCOP(investment.finalAmount)}
          </span>
        </div>

        {/* Total invertido */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Total invertido</span>
          <span className="text-gray-700">
            {formatCOP(investment.totalInvested)}
          </span>
        </div>

        {/* Intereses */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Ganancia</span>
          <span className="text-green-600 font-medium">
            {formatCOP(investment.totalInterest)}
          </span>
        </div>
      </div>
    </div>
  );
}
