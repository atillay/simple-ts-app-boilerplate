"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const db_1 = require("./infrastructure/db");
const item_routes_1 = __importDefault(require("./routes/item.routes"));
const item_repository_1 = require("./repository/item.repository");
const app = (0, express_1.default)();
const PORT = 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
(async () => {
    const db = await (0, db_1.getDbInstance)();
    const itemRepository = (0, item_repository_1.createItemRepository)(db);
    app.use("/", (0, item_routes_1.default)(itemRepository));
    app.listen(PORT, () => {
        console.log(`API running at http://localhost:${PORT}`);
    });
})();
