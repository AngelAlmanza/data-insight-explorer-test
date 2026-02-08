import { ChartSection } from "@/components/ChartSection";
import { DataProvider } from "@/components/DataProvider";
import { FiltersSection } from "@/components/FiltersSection";
import { KPISection } from "@/components/KPISection";
import { InventoryMovement, Sales } from "@/interfaces";
import { generateMockData } from "@/utils/generateMockData";
import { parseStringBoolean } from "@/utils/parseStringBoolean";
import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = await cookies()
  const isDataInitialized = parseStringBoolean(cookieStore.get("data_initialized")?.value)

  let sales: Sales[] = [];
  let movements: InventoryMovement[] = [];

  if (!isDataInitialized) {
    const data = generateMockData();
    sales = data.sales;
    movements = data.movements
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <DataProvider
        isDataInitialized={isDataInitialized}
        movements={movements}
        sales={sales}
      >
        <FiltersSection />
        <KPISection />
        <ChartSection />
      </DataProvider>
    </div>
  );
}
