import { Product } from "../types";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:8000/products");

  if (!res.ok) {
    throw new Error("Error fetching products");
  }

  return res.json();
}
