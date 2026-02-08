import { InventoryMovement, Sales } from "@/interfaces";

/**
 * KPI: Ventas totales en valor monetario ($)
 */
export const calculateTotalSales = (filteredSales: Sales[]): number => {
  return filteredSales.reduce((sum, sale) => sum + sale.totalPrice, 0);
};

/**
 * KPI: Inventario disponible (unidades en stock)
 * Calcula el stock neto a partir de movimientos: suma ENTRY - suma SALE
 */
export const calculateAvailableInventory = (
  movements: InventoryMovement[],
): number => {
  return movements.reduce((stock, movement) => {
    if (movement.type === "ENTRY") return stock + movement.quantity;
    if (movement.type === "SALE") return stock - movement.quantity;
    return stock;
  }, 0);
};

/**
 * Calcula inventario disponible hasta una fecha específica
 * Útil para calcular el stock al inicio de un periodo (para tendencia)
 */
export const calculateInventoryAtDate = (
  movements: InventoryMovement[],
  cutoffDate: Date,
): number => {
  return movements
    .filter((m) => new Date(m.date) < cutoffDate)
    .reduce((stock, movement) => {
      if (movement.type === "ENTRY") return stock + movement.quantity;
      if (movement.type === "SALE") return stock - movement.quantity;
      return stock;
    }, 0);
};

/**
 * KPI: Rotación de inventario
 * Fórmula: Unidades vendidas / Inventario disponible promedio
 * Un valor alto indica que el inventario se desplaza rápidamente
 */
export const calculateInventoryTurnover = (
  filteredSales: Sales[],
  availableInventory: number,
): number => {
  const totalUnitsSold = filteredSales.reduce(
    (sum, sale) => sum + sale.quantity,
    0,
  );
  if (availableInventory <= 0) return 0;
  return totalUnitsSold / availableInventory;
};

/**
 * Calcula el porcentaje de cambio entre el valor actual y el anterior
 * Retorna el valor de cambio y si es positivo o negativo
 */
export const calculateTrend = (
  currentValue: number,
  previousValue: number,
): { value: number; isPositive: boolean } => {
  if (previousValue === 0) {
    if (currentValue === 0) return { value: 0, isPositive: true };
    return { value: 100, isPositive: true };
  }
  const change = ((currentValue - previousValue) / previousValue) * 100;
  const rounded = Math.round(change * 10) / 10;
  return {
    value: rounded,
    isPositive: change >= 0,
  };
};
