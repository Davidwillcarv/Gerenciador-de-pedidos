/*
  Warnings:

  - Added the required column `duration` to the `RouteLog` table without a default value. This is not possible if the table is not empty.
  - Added the required column `path` to the `RouteLog` table without a default value. This is not possible if the table is not empty.
  - Added the required column `statusCode` to the `RouteLog` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_RouteLog" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "method" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "statusCode" INTEGER NOT NULL,
    "duration" TEXT NOT NULL,
    "route" TEXT NOT NULL,
    "body" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_RouteLog" ("body", "createdAt", "id", "method", "route") SELECT "body", "createdAt", "id", "method", "route" FROM "RouteLog";
DROP TABLE "RouteLog";
ALTER TABLE "new_RouteLog" RENAME TO "RouteLog";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
