import { Request, Response, Router } from "express";
import { ItemRepository } from "../repository/item.repository";
import { Item } from "../model/item.model";

const createItemRoutes = (router: Router, itemRepository: ItemRepository) => {
  router.get("/items", async (req: Request, res: Response) => {
    try {
      const items = await itemRepository.findAll();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch items", error });
    }
  });

  router.post("/items", async (req: Request, res: Response) => {
    try {
      const itemData: Omit<Item, "id"> = req.body;
      const createdItem = await itemRepository.create(itemData);
      res.status(201).json(createdItem);
    } catch (error) {
      res.status(500).json({ message: "Failed to create item", error });
    }
  });

  return router;
};

export default createItemRoutes;
