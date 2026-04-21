export type ProductType = "ahorros" | "empresarial" | "nomina";

export type Currency = "COP";

export interface Product {
  id: string;
  name: string;
  type: ProductType;
  interestRate: number;
  currency: Currency;
  minBalance: number;
  description: string;
}
