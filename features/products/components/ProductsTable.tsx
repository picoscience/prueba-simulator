import { Product } from "../types";
import GenericTable from "./GenericTable";
import GeneralButton from "./GeneralButton";

interface ProductsTableProps {
  data: Product[];
  onSimulate: (product: Product) => void;
  onCreate: (product: Product) => void;
}

export default function ProductsTable({
  data,
  onSimulate,
  onCreate,
}: ProductsTableProps) {
  return (
    <GenericTable
      data={data}
      columns={[
        {
          key: "id",
          label: "ID",
        },
        {
          key: "type",
          label: "Tipo",
          render: (item) => item.type.toUpperCase(),
        },
        { key: "currency", label: "Moneda" },
        { key: "name", label: "Nombre" },
        {
          key: "interestRate",
          label: (
            <div className="w-full flex justify-center items-center">
              {"Tasa de Interés"}
            </div>
          ),
          render: (item) => (
            <div className="w-full flex justify-center items-center">
              {`${(item.interestRate * 100).toFixed(2)}%`}
            </div>
          ),
        },
      ]}
      getRowKey={(item) => item.id}
      actions={(item: Product) => {
        return (
          <div className="flex items-center justify-center gap-3">
            <GeneralButton onClick={() => onSimulate(item)}>
              Simular
            </GeneralButton>
            <GeneralButton onClick={() => onCreate(item)}>Crear</GeneralButton>
          </div>
        );
      }}
    />
  );
}
