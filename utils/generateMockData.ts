import { PRODUCTS_DATA } from "@/data/products";
import { ZONES_DATA } from "@/data/zones";
import { InventoryMovement, Sales } from "@/interfaces";
import { randomUUID } from "node:crypto";

export const generateMockData = () => {
  const sales: Sales[] = [];
  const movements: InventoryMovement[] = [];
  const daysToGoBack = 90;

  // Tracker de stock local para la simulación
  const stockTracker: Record<string, number> = {};

  // 1. Inicialización: Entry de 100 unidades por producto/zona
  PRODUCTS_DATA.forEach((product) => {
    ZONES_DATA.forEach((zone) => {
      const key = `${product.id}-${zone.id}`;
      stockTracker[key] = 100;

      movements.push({
        id: randomUUID(),
        date: new Date(
          Date.now() - daysToGoBack * 24 * 60 * 60 * 1000,
        ).toISOString(),
        productId: product.id,
        type: "ENTRY",
        zoneId: zone.id,
        quantity: 100,
      });
    });
  });

  // 2. Simulación día a día
  for (let i = daysToGoBack; i >= 0; i--) {
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate() - i);
    const dateStr = currentDate.toISOString();

    PRODUCTS_DATA.forEach((product) => {
      ZONES_DATA.forEach((zone) => {
        const key = `${product.id}-${zone.id}`;

        // Simular ventas aleatorias (0 a 5 unidades)
        const qtySold = Math.floor(Math.random() * 6);

        if (qtySold > 0 && stockTracker[key] >= qtySold) {
          stockTracker[key] -= qtySold;

          const sale: Sales = {
            id: randomUUID(),
            date: dateStr,
            productId: product.id,
            quantity: qtySold,
            zoneId: zone.id,
            unitPrice: product.price,
            totalPrice: product.price * qtySold,
          };
          sales.push(sale);

          movements.push({
            id: randomUUID(),
            date: dateStr,
            productId: product.id,
            type: "SALE",
            zoneId: zone.id,
            quantity: qtySold,
          });
        }

        // 3. Umbral de reposición (30 unidades)
        if (stockTracker[key] <= 30) {
          const replenishment = 70; // Volver a cerca de 100
          stockTracker[key] += replenishment;

          movements.push({
            id: randomUUID(),
            date: dateStr,
            productId: product.id,
            type: "ENTRY",
            zoneId: zone.id,
            quantity: replenishment,
          });
        }
      });
    });
  }

  return { sales, movements };
};
