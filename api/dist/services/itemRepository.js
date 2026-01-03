"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemRepository = void 0;
class ItemRepository {
    constructor(db) {
        this.db = db;
    }
    async findAll() {
        return this.db.all("SELECT * FROM items");
    }
}
exports.ItemRepository = ItemRepository;
