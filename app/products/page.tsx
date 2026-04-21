import ProductsList from "@/features/products/components/ProductsList";
import { getProducts } from "@/features/products/services/getProducts";
export const revalidate = 60;

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsList products={products} />;
}
