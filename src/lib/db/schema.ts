import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text().primaryKey(),
  email: text().notNull().unique(),
  passwordHash: text().notNull(),
  name: text(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const file = pgTable("file", {
  id: uuid().primaryKey(),
  //    file or folder
  name: text().notNull(),
  path: text().notNull(), // /document/projects/resume
  size: integer().notNull(),
  type: text().notNull(),

  //    storage info
  fileUrl: text().notNull(),
  thumbnailUrl: text(),

  //     ownership
  userId: text().notNull(),
  parentId: uuid(),

  //     file/folder flags
  isFolder: boolean().notNull().default(false),
  isStarred: boolean().notNull().default(false),
  isTrash: boolean().notNull().default(false),

  //  timestamps
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

export type SelectUser = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export type SelectFile = typeof file.$inferSelect;
export type InsertFile = typeof file.$inferInsert;
