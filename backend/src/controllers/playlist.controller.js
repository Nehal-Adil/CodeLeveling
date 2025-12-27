import { db } from "../config/db.js";

const getAllListDetails = async (req, res) => {
  try {
    const playlists = await db.playlist.findMany({
      where: { userId: req.user.id },
      include: { problems: { include: { problem: true } } },
    });

    res.status(200).json({
      success: true,
      message: "Playlists retrieved successfully",
      playlists,
    });
  } catch (error) {
    console.log("Error in getAllListDetails: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getPlaylistDetails = async (req, res) => {
  try {
    const { playlistId } = req.params;

    const playlist = await db.playlist.findUnique({
      where: { id: playlistId, userId: req.user.id },
      include: {
        problems: { include: { problem: true } },
      },
    });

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

    const playlist = await db.playlist.create({
      data: {
        name,
        description,
        userId,
      },
    });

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

    // create records for each problem in the playlist
    const problemsInPlaylist = await db.problemsInPlaylist.createMany({
      data: problemIds.map((problemId) => ({
        playlistId,
        problemId,
      })),
    });

    res.status(201).json({
      success: true,
      message: "Problems added to playlist successfully",
      problemsInPlaylist,
    });
  } catch (error) {
    console.log("Error in addProblemToPlaylist: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deletePlaylist = async (req, res) => {
  try {
    const { playlistId } = req.params;

    const playlist = await db.playlist.delete({
      where: { id: playlistId },
    });

    res.status(200).json({
      success: true,
      message: "Playlist deleted successfully",
      playlist,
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

    const deleteProblem = await db.problemsInPlaylist.deleteMany({
      where: {
        playlistId,
        problemId: { in: problemIds },
      },
    });

    res.status(200).json({
      success: true,
      message: "Problems removed from playlist successfully",
      deleteProblem,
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
