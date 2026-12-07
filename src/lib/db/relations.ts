import { defineRelations } from 'drizzle-orm';
import * as schema from './schema';

export const fileRelations = defineRelations(schema, (r) => ({
    file: {
        // Points upward to the parent folder (1-to-1)
        parent: r.one.file({
            from: r.file.parentId,
            to: r.file.id,
        }),

        // Points downward to all nested files/folders (1-to-Many)
        children: r.many.file(),
    },
}));
