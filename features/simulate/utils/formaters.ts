export const formatCOP = (value?: number) => {
  if (!value) return "";
  return new Intl.NumberFormat("es-CO").format(value);
};

export const parseCOP = (value: string) => {
  if (!value || value.trim() === "") return undefined;
  return Number(value.replace(/\./g, "").replace(/[^\d]/g, ""));
};
