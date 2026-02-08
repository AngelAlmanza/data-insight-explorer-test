import { InventoryMovement, Sales } from "@/interfaces";

const DB_NAME = "DashboardDB-test-1";
const DB_VERSION = 1;

export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("sales"))
        db.createObjectStore("sales", { keyPath: "id" });
      if (!db.objectStoreNames.contains("movements"))
        db.createObjectStore("movements", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const saveToIndexedDB = async (
  sales: Sales[],
  movements: InventoryMovement[],
) => {
  const db = await initDB();
  const tx = db.transaction(["sales", "movements"], "readwrite");

  sales.forEach((s) => tx.objectStore("sales").put(s));
  movements.forEach((m) => tx.objectStore("movements").put(m));

  return new Promise((resolve) => {
    tx.oncomplete = () => {
      // Establecer cookie por 1 día (Next.js compatible)
      document.cookie = "data_initialized=true; max-age=86400; path=/";
      resolve(true);
    };
  });
};

export const getDataFromIndexedDB = async () => {
  const db = await initDB();

  const getAll = (storeName: string): Promise<unknown[]> => {
    return new Promise((resolve) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
    });
  };

  const sales = await getAll("sales") as Sales[];
  const movements = await getAll("movements") as InventoryMovement[];

  return { sales, movements };
};
