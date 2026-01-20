import { and, eq, inArray } from "drizzle-orm";
import { db } from "../db/index.js";
import { playlists } from "../db/schema/playlist.js";
import { problems } from "../db/schema/problem.js";
import { problemsInPlaylist } from "../db/schema/problemInPlaylist.js";

const getAllListDetails = async (req, res) => {
  try {
    const rows = await db
      .select({ playlist: playlists, problem: problems })
      .from(playlists)
      .leftJoin(problemsInPlaylist, eq(problemsInPlaylist.playlistId, playlists.id))
      .leftJoin(problems, eq(problemsInPlaylist.problemId, problems.id))
      .where(eq(playlists.userId, req.user.id));

    // Your "problem->id" field references a column "problems"."id", but the table "problems" is not part of the query! Did you forget to join it?

    // .playlist.findMany({
    //   where: { userId: req.user.id },
    //   include: { problems: { include: { problem: true } } },
    // });

    const grouped = {};

    for (const row of rows) {
      const pid = row.playlist.id;
      if (!grouped[pid]) {
        grouped[pid] = { ...row.playlist, problems: [] };
      }
      if (row.problem) {
        grouped[pid].problems.push(row.problem);
      }
    }

    const result = Object.values(grouped);

    res.status(200).json({
      success: true,
      message: "Playlists retrieved successfully",
      playlists: result,
    });
  } catch (error) {
    console.log("Error in getAllListDetails: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getPlaylistDetails = async (req, res) => {
  try {
    const { playlistId } = req.params;

    const [playlist] = await db
      .select({ playlist: playlists, problem: problems })
      .from(playlists)
      .leftJoin(problemsInPlaylist, eq(problemsInPlaylist.playlistId, playlists.id))
      .leftJoin(problems, eq(problemsInPlaylist.problemId, problems.id))
      .where(eq(playlists.id, playlistId))
      .limit(1);

    // .playlist.findUnique({
    //   where: { id: playlistId, userId: req.user.id },
    //   include: {
    //     problems: { include: { problem: true } },
    //   },
    // });

    if (!playlist) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    res.status(200).json({
      success: true,
      message: "Playlist retrieved successfully",
      playlist,
    });
  } catch (error) {
    console.log("Error in getPlaylistDetails: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const createPlaylist = async (req, res) => {
  try {
    const { name, description } = req.body;

    const userId = req.user.id;

    const playlist = await db
      .insert(playlists)
      .values({
        name,
        description,
        userId,
      })
      .returning();

    res.status(201).json({
      success: true,
      message: "Playlist created successfully",
      playlist,
    });
  } catch (error) {
    console.log("Error in createPlaylist: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const addProblemToPlaylist = async (req, res) => {
  try {
    const { playlistId } = req.params;
    const { problemIds } = req.body;

    if (!Array.isArray(problemIds) || problemIds.length === 0) {
      return res
        .status(400)
        .json({ message: "Problem ids must be an array with at least one element" });
    }

    const values = problemIds.map((problemId) => ({
      playlistId,
      problemId,
    }));

    // create records for each problem in the playlist
    await db
      .insert(problemsInPlaylist)
      .values(values)
      .onConflictDoNothing({
        target: [problemsInPlaylist.playlistId, problemsInPlaylist.problemId],
      });

    // .problemsInPlaylist.createMany({
    //   data: problemIds.map((problemId) => ({
    //     playlistId,
    //     problemId,
    //   })),
    // });

    res.status(201).json({
      success: true,
      message: "Problems added to playlist successfully",
    });
  } catch (error) {
    console.log("Error in addProblemToPlaylist: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deletePlaylist = async (req, res) => {
  try {
    const { playlistId } = req.params;

    await db.delete(playlists).where(eq(playlists.id, playlistId));

    res.status(200).json({
      success: true,
      message: "Playlist deleted successfully",
    });
  } catch (error) {
    console.log("Error in deletePlaylist: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const removeProblemFromPlaylist = async (req, res) => {
  try {
    const { playlistId } = req.params;
    const { problemIds } = req.body;

    if (!Array.isArray(problemIds) || problemIds.length === 0) {
      return res
        .status(400)
        .json({ message: "Problem ids must be an array with at least one element" });
    }

    await db
      .delete(problemsInPlaylist)
      .where(
        and(
          eq(problemsInPlaylist.playlistId, playlistId),
          inArray(problemsInPlaylist.problemId, problemIds)
        )
      );

    // .problemsInPlaylist.deleteMany({
    //   where: {
    //     playlistId,
    //     problemId: { in: problemIds },
    //   },
    // });

    res.status(200).json({
      success: true,
      message: "Problems removed from playlist successfully",
    });
  } catch (error) {
    console.log("Error in removeProblemFromPlaylist: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export {
  getAllListDetails,
  getPlaylistDetails,
  createPlaylist,
  addProblemToPlaylist,
  deletePlaylist,
  removeProblemFromPlaylist,
};
