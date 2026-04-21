import products from "@/features/products/data/products.json";
import { Product } from "../types";

export async function getProducts() {
  return products as Product[];
}
