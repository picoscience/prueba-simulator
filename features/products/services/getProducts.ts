import { httpClient } from "@/shared/services/httpClient";
import { Product } from "../types";
import { productsEndpoints } from "./endpoints";

export async function getProducts() {
  try {
    const { data } = await httpClient.get<Product[]>(
      productsEndpoints.getAllProducts,
    );

    return { data, error: null };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { data: [], error: "Error fetching products" };
  }
}
