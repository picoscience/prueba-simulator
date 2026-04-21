"use client";

import { useSearchParams } from "next/navigation";
import SimulationForm from "./SimulationForm";
import { useState } from "react";
import { ISimulatorFormData } from "../types";
import Predictor from "./Predictor";

export default function Simulator() {
  const [dataForm, setDataForm] = useState<ISimulatorFormData | null>(null);
  const searchParams = useSearchParams();
  const interestRate = searchParams.get("interestRate");
  const name = searchParams.get("name");
  const onsubmit = (data: ISimulatorFormData) => {
    setDataForm(data);
  };
  //suponiendo ningun producto puede terner 0% tasa de interes
  if (
    !interestRate ||
    isNaN(Number(interestRate)) ||
    Number(interestRate) <= 0
  ) {
    return <div>Hay un error con la elección del producto</div>;
  }
  return (
    <>
      <h2 className="text-xl font-semibold text-gray-900 tracking-tight">
        {name}
      </h2>
      <h3 className="text-gray-600 tracking-tight italic">
        Tasa de interes: {`${(Number(interestRate) * 100).toFixed(2)}%`}
      </h3>
      <SimulationForm onsubmit={onsubmit} />
      {dataForm && (
        <Predictor data={dataForm} interestRate={Number(interestRate)} />
      )}
    </>
  );
}
