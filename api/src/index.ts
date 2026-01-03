import express from "express";
import cors from "cors";
import { getDbInstance } from "./infrastructure/db";
import createItemRoutes from "./routes/item.routes";
import { createItemRepository } from "./repository/item.repository";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

(async () => {
  const db = await getDbInstance();
  const router = express.Router();

  const itemRepository = createItemRepository(db);

  app.use("/", createItemRoutes(router, itemRepository));

  app.listen(PORT, () => {
    console.log(`API running at http://localhost:${PORT}`);
  });
})();
