"use client";

import GeneralButton from "@/features/products/components/GeneralButton";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 flex flex-col items-center text-center">
      <div className="max-w-2xl gap-2 flex flex-col items-center justify-center">
        <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">
          Simulador financiero
        </p>

        <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-4">
          Bancasim
        </h1>

        <p className="text-base text-gray-600 mb-8">
          Calcula la rentabilidad de tus ahorros de forma simple y clara.
        </p>

        <GeneralButton onClick={() => router.push("/products")}>
          Ver productos
        </GeneralButton>
      </div>
    </div>
  );
}
