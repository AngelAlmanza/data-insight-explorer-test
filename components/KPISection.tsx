"use client"

import { useDataStore } from '@/store/dataStore';
import { useFilterStore } from '@/store/filtersStore';
import { useFilteredDataStore } from '@/store/filteredDataStore';
import { DollarSign, Package, TrendingUp } from 'lucide-react';
import { KPICard } from './KPICard';
import { formatCurrency } from '@/utils/formatCurrency';
import { useMemo, useEffect } from 'react';
import {
  filterSales,
  filterMovementsByCategoryAndZone,
  filterSalesPreviousPeriod,
  getDateCutoff,
} from '@/utils/filterData';
import {
  calculateTotalSales,
  calculateAvailableInventory,
  calculateInventoryTurnover,
  calculateTrend,
  calculateInventoryAtDate,
} from '@/utils/calculateKPIs';

export const KPISection = () => {
  const { sales, movements } = useDataStore();
  const { timePeriod, selectedCategory, selectedZone } = useFilterStore();
  const { setFilteredSales, setFilteredMovements } = useFilteredDataStore();

  const filters = useMemo(() => ({
    timePeriod,
    selectedCategory,
    selectedZone,
  }), [timePeriod, selectedCategory, selectedZone]);

  // --- Datos filtrados ---

  const filteredSales = useMemo(
    () => filterSales(sales, filters),
    [sales, filters],
  );

  // Movimientos filtrados por categoría/zona (sin filtro de tiempo → stock actual)
  const filteredMovements = useMemo(
    () => filterMovementsByCategoryAndZone(movements, filters),
    [movements, filters],
  );

  // Ventas del periodo anterior (para calcular tendencias)
  const previousPeriodSales = useMemo(
    () => filterSalesPreviousPeriod(sales, filters),
    [sales, filters],
  );

  // --- Guardar datos filtrados en store global (para ChartSection) ---

  useEffect(() => {
    setFilteredSales(filteredSales);
    setFilteredMovements(filteredMovements);
  }, [filteredSales, filteredMovements, setFilteredSales, setFilteredMovements]);

  // --- Cálculo de KPIs ---

  const totalSales = useMemo(
    () => calculateTotalSales(filteredSales),
    [filteredSales],
  );

  const availableInventory = useMemo(
    () => calculateAvailableInventory(filteredMovements),
    [filteredMovements],
  );

  const inventoryTurnover = useMemo(
    () => calculateInventoryTurnover(filteredSales, availableInventory),
    [filteredSales, availableInventory],
  );

  // --- Valores del periodo anterior (para tendencias) ---

  const previousTotalSales = useMemo(
    () => calculateTotalSales(previousPeriodSales),
    [previousPeriodSales],
  );

  const previousTurnover = useMemo(() => {
    const previousUnitsSold = previousPeriodSales.reduce(
      (sum, s) => sum + s.quantity, 0,
    );
    if (availableInventory <= 0) return 0;
    return previousUnitsSold / availableInventory;
  }, [previousPeriodSales, availableInventory]);

  const inventoryAtPeriodStart = useMemo(() => {
    const cutoff = getDateCutoff(filters.timePeriod);
    return calculateInventoryAtDate(filteredMovements, cutoff);
  }, [filteredMovements, filters.timePeriod]);

  // --- Tendencias ---

  const salesTrend = useMemo(
    () => calculateTrend(totalSales, previousTotalSales),
    [totalSales, previousTotalSales],
  );

  const turnoverTrend = useMemo(
    () => calculateTrend(inventoryTurnover, previousTurnover),
    [inventoryTurnover, previousTurnover],
  );

  const inventoryTrend = useMemo(
    () => calculateTrend(availableInventory, inventoryAtPeriodStart),
    [availableInventory, inventoryAtPeriodStart],
  );

  const periodLabel = timePeriod === '7d' ? '7' : timePeriod === '30d' ? '30' : '90';

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <KPICard
        title="Ventas Totales"
        value={formatCurrency(totalSales)}
        subtitle={`Ultimos ${periodLabel} dias`}
        icon={DollarSign}
        iconColor="text-green-600"
        trend={salesTrend}
      />
      <KPICard
        title="Rotacion de Inventario"
        value={inventoryTurnover.toFixed(2)}
        subtitle="Indice de rotación"
        icon={TrendingUp}
        iconColor="text-blue-600"
        trend={turnoverTrend}
      />
      <KPICard
        title="Inventario Disponible"
        value={availableInventory.toLocaleString()}
        subtitle="Unidades en stock"
        icon={Package}
        iconColor="text-orange-600"
        trend={inventoryTrend}
      />
    </div>
  );
};
