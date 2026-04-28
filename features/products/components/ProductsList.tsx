"use client";

import { useEffect, useState } from "react";
import { Product } from "../types";
import ProductsTable from "./ProductsTable";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type ConfigValue = "" | "name" | "type";

const configList: { name: string; value: ConfigValue }[] = [
  { name: "Filtrar por...", value: "" },
  { name: "Nombre", value: "name" },
  { name: "Tipo", value: "type" },
];

interface ProductsListProps {
  products: Product[];
  error: string | null;
}
export default function ProductsList({ products, error }: ProductsListProps) {
  const router = useRouter();
  const [searchItem, setSearchItem] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");
  const [selectedAttribute, setSelectedAttribute] = useState<ConfigValue>("");
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);
  const handleSimulate = (product: Product) => {
    router.push(
      `/simulator?interestRate=${product.interestRate}&name=${encodeURIComponent(product.name)}`,
    );
  };
  const handleCreate = (product: Product) => {
    router.push(
      `/onboarding?product_id=${product.id}&name=${encodeURIComponent(product.name)}`,
    );
  };
  const handleAttributeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as ConfigValue;
    setSelectedAttribute(value);
  };
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceSearch(searchItem);
    }, 300);
    return () => {
      clearTimeout(handler);
    };
  }, [searchItem]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchItem(e.target.value);
  };
  const filteredProducts = products.filter((product) => {
    // Si no hay término de búsqueda, mostrar todos
    // usamos trim para evitar que solo ingresen espacios, y no hacer llamados innecesarios a la API
    const searchItem = debounceSearch.trim();
    if (!searchItem) return true;

    const searchTerm = searchItem.toLowerCase().trim();
    if (!selectedAttribute) {
      return (
        product.name.toLowerCase().includes(searchTerm) ||
        product.type.toLowerCase().includes(searchTerm)
      );
    } else {
      return String(product[selectedAttribute])
        .toLowerCase()
        .includes(searchTerm);
    }
  });
  return (
    <div className="w-full p-10 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Buscar por nombre o tipo..."
          value={searchItem}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-sm"
        />

        <select
          value={selectedAttribute ?? ""}
          onChange={handleAttributeChange}
          className="w-full sm:w-48 p-3 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition cursor-pointer"
        >
          {configList.map((config) => (
            <option key={config.value} value={config.value}>
              {config.name}
            </option>
          ))}
        </select>
      </div>
      <ProductsTable
        data={filteredProducts}
        onSimulate={handleSimulate}
        onCreate={handleCreate}
      />
    </div>
  );
}
