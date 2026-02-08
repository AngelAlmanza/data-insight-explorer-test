"use client"

import { getDataFromIndexedDB } from "@/utils/indexDbUtils";
import { useEffect } from "react";
import { InventoryMovement, Sales } from "@/interfaces"
import { saveToIndexedDB } from "@/utils/indexDbUtils";
import { useDataStore } from "@/store/dataStore";

type Props = {
  movements: InventoryMovement[];
  sales: Sales[];
  isDataInitialized: boolean;
  children: React.ReactNode;
}

export const DataProvider = ({ movements, sales, isDataInitialized, children }: Props) => {
  const { setSales, setMovements } = useDataStore();

  useEffect(() => {
    // Si data esta inicializada los datos de las props vendran vacios, por lo que debemos consultar los datos en indexedDB
    if (isDataInitialized) {
      getDataFromIndexedDB().then(res => {
        setSales(res.sales);
        setMovements(res.movements);
      })
    } else {
      // Si data no esta inicializada, los datos de las props vendran llenos, por lo que debemos guardarlos en indexedDB y guardarlos en el state
      saveToIndexedDB(sales, movements).then(() => {
        setSales(sales);
        setMovements(movements);
      })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <main className="space-y-6">{children}</main>
  )
}