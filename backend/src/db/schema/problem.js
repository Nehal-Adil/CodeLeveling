import { jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./user";

export const difficultyEnum = pgEnum("difficulty", ["EASY", "MEDIUM", "HARD"]);

export const problems = pgTable("problems", {
  id: uuid("id").defaultRandom().primaryKey(),

  title: text("title").notNull(),

  description: text("description"),

  difficulty: difficultyEnum("difficulty").notNull(),

  tags: text("tags").array(),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  example: jsonb("example").notNull(),

  constraints: text("constraints").notNull(),

  hints: text("hints"),

  editorial: text("editorial"),

  testcases: jsonb("testcases").notNull(),

  codeSnipperts: jsonb("codeSnippets").notNull(),

  referenceSolutions: jsonb("referenceSolutions").notNull(),

  createdAt: timestamp("created_at").defaultNow(),

  updatedAt: timestamp("updated_at").defaultNow(),
});
