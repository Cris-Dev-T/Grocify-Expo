import { create } from "zustand";

export type GroceryCategory = "Produce" | "Dairy" | "Bakery" | "Pantry" | "Snacks";
export type GroceryPriority = "low" | "medium" | "high";

export interface GroceryItem {
    id: string;
    name: string;
    category: GroceryCategory;
    quantity: number;
    price: number; // <-- 1. Agregado al modelo del producto
    purchased: boolean;
    priority: GroceryPriority;
}


export interface CreateItemInput {
    name: string;
    category: GroceryCategory;
    quantity: number;
    price: number; // <-- 2. Agregado al formulario de creación
    priority: GroceryPriority;
}

type ItemsResponse = { items: GroceryItem[] };
type ItemResponse = { item: GroceryItem };

interface GroceryStore {
    items: GroceryItem[];
    isLoading: boolean;
    error: string | null;
    loadItems: () => Promise<void>;
    addItem: (input: CreateItemInput) => Promise<GroceryItem | void>;
    updateQuantity: (id: string, quantity: number) => Promise<void>;
    updatePrice: (id: string, price: number) => Promise<void>; // <-- 4. Firma de acción para editar precio
    togglePurchased: (id: string) => Promise<void>;
    removeItem: (id: string) => Promise<void>;
    clearPurchased: () => Promise<void>;
}

export const useGroceryStore = create<GroceryStore>()((set, get) => ({
    items: [],
    isLoading: false,
    error: null,


    loadItems: async () => {
        set({ isLoading: true, error: null });
        try {
            const res = await fetch("/api/items");
            const payload = (await res.json()) as ItemsResponse;
            //console.log("Payload en loadItems: ", payload);
            if (!res.ok) throw new Error(`Request failed (${res.status})`);
            set({ items: payload.items })
        } catch (error) {
            console.log("Error loading items: ", error);
            const message = error instanceof Error ? error.message : "Error desconocido";
            console.log("Error loading items: ", error);
            set({ error: message }); // 👈 Guarda el error en Zustand
        } finally {
            set({ isLoading: false }); // 👈 Apaga el spinner pase lo que pase
        }
    },
    addItem: async (input: CreateItemInput) => {
        set({ error: null });
        try {
            const res = await fetch("/api/items", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: input.name,
                    category: input.category,
                    quantity: Math.max(1, input.quantity),
                    price: Math.max(0, Number(input.price) || 0), // <-- 3. Enviamos el precio al backend
                    priority: input.priority,
                }),
            });

            const payload = (await res.json()) as ItemResponse;
            if (!res.ok) throw new Error(`Request failed (${res.status})`);
            set((state) => ({ items: [payload.item, ...state.items] }));
            return payload.item;
        } catch (error) {
            // const message = error instanceof Error ? error.message : "Failed to add item";
            // set({ error: message });
            // throw error; // 👈 Opcional: avisa al formulario que no limpie los inputs porque falló
            console.error("Error adding item");
            set({ error: "Something went wrong" });

        }
    },
    updateQuantity: async (id: string, quantity: number) => {
        const nextQuantity = Math.max(1, quantity);
        set({ error: null });

        try {
            const res = await fetch(`/api/items/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ quantity: nextQuantity }),
            });

            const payload = (await res.json()) as ItemResponse;
            if (!res.ok) throw new Error(`Request failed (${res.status})`);

            set((state) => ({
                items: state.items.map((item) => (item.id === id ? payload.item : item))
            }));

        } catch (error) {
            console.error("Error updating quantity: ", error);
            set({ error: "Something went wrong" });
        }

    },

    updatePrice: async (id: string, price: number) => {
        const nextPrice = Math.max(0, Number(price) || 0);
        set({ error: null });

        try {
            const res = await fetch(`/api/items/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ price: nextPrice }),
            });

            const payload = (await res.json()) as ItemResponse;
            if (!res.ok) throw new Error(`Request failed (${res.status})`);

            set((state) => ({
                items: state.items.map((item) => (item.id === id ? payload.item : item))
            }));
        } catch (error) {
            console.error("Error updating price: ", error);
            set({ error: "Something went wrong" });
        }
    },
    togglePurchased: async (id: string) => {
        const currentItem = get().items.find((item) => item.id === id);
        if (!currentItem) return;

        const nextPurchased = !currentItem.purchased;
        set({ error: null });
        try {
            const res = await fetch(`/api/items/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ purchased: nextPurchased }),
            });

            const payload = (await res.json()) as ItemResponse;
            if (!res.ok) throw new Error(`Request failed (${res.status})`);
            set((state) => ({
                items: state.items.map((item) => (item.id === id ? payload.item : item))
            }));
        } catch (error) {
            console.error("Error toggling purchased: ", error);
            set({ error: "Something went wrong" });
        }

    },
    removeItem: async (id: string) => {
        set({ error: null });
        try {
            const res = await fetch(`/api/items/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error(`Request failed (${res.status})`);
            set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
        } catch (error) {
            console.error("Error removing item: ", error);
            set({ error: "Something went wrong" });
        }
    },
    clearPurchased: async () => {
        set({ error: null });
        try {
            const res = await fetch("/api/items/clear-purchased", { method: "POST" });
            if (!res.ok) throw new Error(`Request failed (${res.status})`);

            const items = get().items.filter((item) => !item.purchased);
            set({ items });
        } catch (error) {
            console.error("Error clearing purchased: ", error);
            set({ error: "Something went wrong" });
        }
    },

}));