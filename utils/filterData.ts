import { PRODUCTS_DATA } from "@/data/products";
import { InventoryMovement, Sales } from "@/interfaces";
import { TimePeriod } from "@/types";

export interface Filters {
  timePeriod: TimePeriod;
  selectedCategory: string;
  selectedZone: string;
}

export const getDaysFromPeriod = (timePeriod: TimePeriod): number => {
  const daysMap: Record<TimePeriod, number> = {
    "7d": 7,
    "30d": 30,
    "90d": 90,
  };
  return daysMap[timePeriod];
};

export const getDateCutoff = (timePeriod: TimePeriod): Date => {
  const now = new Date();
  now.setDate(now.getDate() - getDaysFromPeriod(timePeriod));
  now.setHours(0, 0, 0, 0);
  return now;
};

export const getProductIdsByCategory = (categoryId: string): string[] => {
  if (categoryId === "all") return PRODUCTS_DATA.map((p) => p.id);
  return PRODUCTS_DATA.filter((p) => p.categoryId === categoryId).map(
    (p) => p.id,
  );
};

/**
 * Filtra ventas por periodo de tiempo, categoría y zona
 */
export const filterSales = (sales: Sales[], filters: Filters): Sales[] => {
  const cutoff = getDateCutoff(filters.timePeriod);
  const productIds = getProductIdsByCategory(filters.selectedCategory);

  return sales.filter((sale) => {
    const saleDate = new Date(sale.date);
    return (
      saleDate >= cutoff &&
      productIds.includes(sale.productId) &&
      (filters.selectedZone === "all" || sale.zoneId === filters.selectedZone)
    );
  });
};

/**
 * Filtra ventas del periodo anterior equivalente (para cálculo de tendencia)
 * Ej: si el periodo actual es 30d, el anterior es de hace 60 a 30 días
 */
export const filterSalesPreviousPeriod = (
  sales: Sales[],
  filters: Filters,
): Sales[] => {
  const days = getDaysFromPeriod(filters.timePeriod);

  const currentCutoff = new Date();
  currentCutoff.setDate(currentCutoff.getDate() - days);
  currentCutoff.setHours(0, 0, 0, 0);

  const previousCutoff = new Date();
  previousCutoff.setDate(previousCutoff.getDate() - days * 2);
  previousCutoff.setHours(0, 0, 0, 0);

  const productIds = getProductIdsByCategory(filters.selectedCategory);

  return sales.filter((sale) => {
    const saleDate = new Date(sale.date);
    return (
      saleDate >= previousCutoff &&
      saleDate < currentCutoff &&
      productIds.includes(sale.productId) &&
      (filters.selectedZone === "all" || sale.zoneId === filters.selectedZone)
    );
  });
};

/**
 * Filtra movimientos por categoría y zona (SIN filtro de tiempo)
 * Se usa para calcular inventario disponible actual
 */
export const filterMovementsByCategoryAndZone = (
  movements: InventoryMovement[],
  filters: Pick<Filters, "selectedCategory" | "selectedZone">,
): InventoryMovement[] => {
  const productIds = getProductIdsByCategory(filters.selectedCategory);

  return movements.filter((movement) => {
    return (
      productIds.includes(movement.productId) &&
      (filters.selectedZone === "all" ||
        movement.zoneId === filters.selectedZone)
    );
  });
};
