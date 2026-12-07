import {pgTable, text, uuid, integer, boolean, timestamp} from "drizzle-orm/pg-core";



export const file=pgTable("file",{
    id:uuid().primaryKey(),
        //    file or folder
    name:text().notNull(),
    path:text().notNull(), // /document/projects/resume
    size:integer().notNull(),
    type:text().notNull(),

        //    storage info
    fileUrl:text().notNull(),
    thumbnailUrl:text(),

        //     ownership
    userId:text().notNull(),
    parentId:uuid(),

        //     file/folder flags
    isFolder: boolean().notNull().default(false),
    isStarred: boolean().notNull().default(false),
    isTrash :boolean().notNull().default(false),

        //  timestamps
    createdAt:timestamp().defaultNow().notNull(),
    updatedAt:timestamp().defaultNow().notNull(),

});

export const SelectFile = typeof file.$inferSelect;
export const InsertFile=typeof file.$inferInsert;

