CREATE TABLE IF NOT EXISTS "file" (
	"id" uuid PRIMARY KEY,
	"name" text NOT NULL,
	"path" text NOT NULL,
	"size" integer NOT NULL,
	"type" text NOT NULL,
	"fileUrl" text NOT NULL,
	"thumbnailUrl" text,
	"userId" text NOT NULL,
	"parentId" uuid,
	"isFolder" boolean DEFAULT false NOT NULL,
	"isStarred" boolean DEFAULT false NOT NULL,
	"isTrash" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "users" (
	"id" text PRIMARY KEY,
	"email" text NOT NULL UNIQUE,
	"passwordHash" text NOT NULL,
	"name" text,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
