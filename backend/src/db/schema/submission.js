import { jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { problems } from "./problem.js";
import { users } from "./user.js";

export const submissions = pgTable("submissions", {
  id: uuid("id").defaultRandom().primaryKey(),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  problemId: uuid("problem_id")
    .notNull()
    .references(() => problems.id, { onDelete: "cascade" }),

  sourceCode: jsonb("source_code").notNull(),

  language: text("language").notNull(),

  stdin: text("stdin"),

  stdout: jsonb("stdout"),

  stderr: jsonb("stderr"),

  compileOutput: jsonb("compile_output"),

  status: text("status").notNull(),

  memory: text("memory"),

  time: text("time"),

  createdAt: timestamp("created_at").defaultNow(),

  updatedAt: timestamp("updated_at").defaultNow(),
});
