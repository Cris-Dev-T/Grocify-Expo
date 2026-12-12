//query: fetch data
//mutation: insert , update, delete data 

import { desc, eq } from "drizzle-orm"; //<---ORDENAMIENTO DE MANERA DESCENDENTE 
import { db } from "./db/client"; //<-----CONEXIÓN A LA BASE DE DATOS 
import { groceryItems } from "./db/schema"; //<----TABLA groceryItems


export const listGroceryItems = async () => {
    const rows = await db.select().from(groceryItems).orderBy(desc(groceryItems.updated_at));

    return rows;
}

export const createGroceryItem = async (input: {
    name: string,
    category: string,
    quantity: number,
    price?: number, // <-- Agregado (opcional por seguridad, con default 0)
    priority: string,
}) => {
    const rows = await db.insert(groceryItems).values({
        id: crypto.randomUUID(),
        name: input.name,
        category: input.category,
        quantity: Math.max(1, input.quantity),
        price: Math.max(0, Number(input.price) || 0), // <-- Guardamos el precio
        purchased: false,
        priority: input.priority,
        updated_at: Date.now(),
    }).returning();

    return rows[0];
}

export const setGroceryItemPurchased = async (id: string, purchased: boolean) => {

    const rows = await db
        .update(groceryItems)
        .set({ purchased, updated_at: Date.now() })
        .where(eq(groceryItems.id, id))
        .returning();

    if (!rows.length) return null;

    return rows[0];
}


export const updateGroceryItemQuantity = async (id: string, quantity: number) => {

    const rows = await db
        .update(groceryItems)
        .set({ quantity: Math.max(1, Math.floor(quantity)), updated_at: Date.now() })
        .where(eq(groceryItems.id, id))
        .returning();

    if (!rows.length) return null;

    return rows[0];
}



export const updateGroceryItemPrice = async (id: string, price: number) => {
    const rows = await db
        .update(groceryItems)
        .set({ price: Math.max(0, Number(price) || 0), updated_at: Date.now() })
        .where(eq(groceryItems.id, id))
        .returning();

    if (!rows.length) return null;

    return rows[0];
}


export const deleteGroceryItem = async (id: string) => {
    await db.delete(groceryItems).where(eq(groceryItems.id, id));
}

export const clearPurchasedItems = async () => {
    await db.delete(groceryItems).where(eq(groceryItems.purchased, true));
}

