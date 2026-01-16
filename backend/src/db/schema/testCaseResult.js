import { boolean, index, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { submissions } from "./submission.js";

export const testCaseResults = pgTable(
  "test_case_results",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    submissionId: uuid("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),

    testCase: integer("test_case").notNull(),

    passed: boolean("passed").notNull(),

    stdout: text("stdout"),

    expected: text("expected").notNull(),

    stderr: text("stderr"),

    compileOutput: text("compile_output"),

    status: text("status").notNull(),

    memory: text("memory"),

    time: text("time"),

    createdAt: timestamp("created_at").defaultNow(),

    updatedAt: timestamp("updated_at").defaultNow(),
  },
  // @@index([submissionId])      - prisma syntax
  (table) => [index("submission_idx").on(table.submissionId)]
);
