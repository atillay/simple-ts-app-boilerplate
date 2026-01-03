"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const createItemRoutes = (itemRepository) => {
    const router = express_1.default.Router();
    router.get("/items", async (req, res) => {
        try {
            const items = await itemRepository.findAll();
            res.json(items);
        }
        catch (error) {
            res.status(500).json({ error: "Failed to fetch items" });
        }
    });
    return router;
};
exports.default = createItemRoutes;
