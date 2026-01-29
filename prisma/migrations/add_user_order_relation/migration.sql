-- Adiciona a coluna userId como opcional
ALTER TABLE "Order" ADD COLUMN "userId" INTEGER;
-- Atualiza registros existentes para um usuário válido (ajuste o id se necessário)
UPDATE "Order" SET "userId" = 1 WHERE "userId" IS NULL;
-- Cria a nova tabela com userId obrigatório e a relação
PRAGMA foreign_keys=off;
CREATE TABLE "Order_new" (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    total_pedido REAL DEFAULT 0,
    status       TEXT DEFAULT 'Pendente',
    createdAt    DATETIME DEFAULT CURRENT_TIMESTAMP,
    deletedAt    DATETIME,
    userId       INTEGER NOT NULL,
    FOREIGN KEY (userId) REFERENCES User(id)
);
INSERT INTO "Order_new" (id, total_pedido, status, createdAt, deletedAt, userId)
SELECT id, total_pedido, status, createdAt, deletedAt, userId FROM "Order";
DROP TABLE "Order";
ALTER TABLE "Order_new" RENAME TO "Order";
PRAGMA foreign_keys=on;
