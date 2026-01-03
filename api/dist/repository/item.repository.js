"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createItemRepository = createItemRepository;
class ItemRepository {
    constructor(db) {
        this.db = db;
    }
    async findAll() {
        return this.db.all("SELECT * FROM items");
    }
}
let instance = null;
function createItemRepository(db) {
    if (!instance) {
        instance = new ItemRepository(db);
    }
    return instance;
}
