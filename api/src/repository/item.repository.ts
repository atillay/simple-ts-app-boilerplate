import { Database } from "sqlite";
import { Item } from "../model/item.model";

const createItemRepository = (db: Database) => {
  return {
    async findAll(): Promise<Item[]> {
      return db.all("SELECT * FROM items");
    },
    async create(item: Omit<Item, "id">): Promise<Item> {
      const result = await db.run("INSERT INTO items (name) VALUES (?)", [
        item.name,
      ]);
      if (result.lastID === undefined) {
        throw new Error(`Last ID not found`);
      }
      return { id: result.lastID, ...item };
    },
  };
};

type ItemRepository = ReturnType<typeof createItemRepository>;

export { createItemRepository };
export type { ItemRepository };
