export type InterestType = "mensual" | "anual";

export interface SimulationInput {
  initialAmount: number;
  monthlyContribution: number;
  months: number;
  interestRate: number;
  interestType: InterestType;
}

export interface SimulationResult {
  finalAmount: number;
  totalInvested: number;
  totalInterest: number;
}

const normalizeRate = (rate: number) => {
  return rate > 1 ? rate / 100 : rate;
};

export function calculateInvestment({
  initialAmount,
  monthlyContribution,
  months,
  interestRate,
  interestType,
}: SimulationInput): SimulationResult {
  const normalizedRate = normalizeRate(interestRate);
  const monthlyRate =
    interestType === "anual" ? normalizedRate / 12 : normalizedRate;

  let balance = initialAmount;

  for (let i = 0; i < months; i++) {
    balance = balance * (1 + monthlyRate);
    balance += monthlyContribution;
  }

  const totalInvested = initialAmount + monthlyContribution * months;

  const totalInterest = balance - totalInvested;

  return {
    finalAmount: balance,
    totalInvested,
    totalInterest,
  };
}
