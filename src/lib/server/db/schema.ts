import { bigint, boolean, doublePrecision, integer, pgTable, text } from "drizzle-orm/pg-core";


export const groceryItems = pgTable("grocery_items", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    category: text("category").notNull(),
    quantity: integer("quantity").notNull().default(1),
    price: doublePrecision("price").notNull().default(0),
    purchased: boolean("purchased").notNull().default(false),
    priority: text("priority").notNull().default("medium"),
    updated_at: bigint("updated_at", { mode: "number" }).notNull()
})



