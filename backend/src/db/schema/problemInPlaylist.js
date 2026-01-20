import { pgTable, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { playlists } from "./playlist.js";
import { problems } from "./problem.js";

export const problemsInPlaylist = pgTable(
  "problem_in_playlist",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    playlistId: uuid("playlist_id")
      .notNull()
      .references(() => playlists.id, { onDelete: "cascade" }),

    problemId: uuid("problem_id")
      .notNull()
      .references(() => problems.id, { onDelete: "cascade" }),

    createdAt: timestamp("created_at").defaultNow(),

    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (table) => [uniqueIndex("playlist_problem_unique").on(table.playlistId, table.problemId)]
);
