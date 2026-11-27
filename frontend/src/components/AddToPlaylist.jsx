import React, { useEffect, useState } from "react";
import { X, Plus, Loader, ChevronDown } from "lucide-react";
import { usePlaylistStore } from "../store/usePlaylistStore";
import { motion } from "motion/react";

function AddToPlaylist({ isOpen, onClose, problemId }) {
  const { playlists, getAllPlaylists, addProblemToPlaylist, isLoading } =
    usePlaylistStore();

  const [selectedPlaylist, setSelectedPlaylist] = useState("");

  console.log("Playlists: ", playlists);

  useEffect(() => {
    if (isOpen) {
      getAllPlaylists();
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedPlaylist) return;

    await addProblemToPlaylist(selectedPlaylist, [problemId]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-10 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-[#0D1424] border border-cyan-400/30 w-full max-w-md shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
      >
        {/* Decorative Top Bar */}
        <div className="h-1 w-full bg-linear-to-r from-transparent via-cyan-400 to-transparent" />

        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-cyan-400/10 bg-cyan-400/5">
          <div>
            <h3 className="text-white orf text-lg tracking-wider uppercase">
              Add to <span className="text-cyan-400">Playlist</span>
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-cyan-400/50 hover:text-poppy hover:rotate-90 transition-all duration-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 jbm">
          <div className="space-y-2 form-control">
            <label className="label block p-0">
              <span className="text-[10px] uppercase tracking-[2px] text-cyan-400/60 jbm">
                // Select Playlist
              </span>
            </label>

            <div className="relative group">
              <select
                className="cp-input w-full px-4 py-3 appearance-none cursor-pointer focus:bg-cyan-400/5 jbm pr-10"
                value={selectedPlaylist}
                onChange={(e) => setSelectedPlaylist(e.target.value)}
                disabled={isLoading}
              >
                <option value="" className="bg-[#0D1424] text-slate-500">
                  -- SELECTION --
                </option>
                {playlists.map((playlist) => (
                  <option
                    key={playlist.id}
                    value={playlist.id}
                    className="bg-[#0D1424] text-cyan-50"
                  >
                    {playlist.name.toUpperCase()}
                  </option>
                ))}
              </select>

              {/* Custom Cyberpunk Arrow Icon */}
              <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-cyan-400/40 group-focus-within:text-cyan-400 transition-colors">
                <ChevronDown className="w-4 h-4" />
              </div>

              {/* Subtle Glow Underline on Focus */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-cyan-400 transition-all duration-300 group-focus-within:w-full shadow-[0_0_8px_#00f5ff]" />
            </div>

            {isLoading && (
              <p className="text-[9px] jbm text-amber-400 animate-pulse tracking-widest mt-1">
                FETCHING DATABASE RECORDS...
              </p>
            )}
          </div>

          <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-cyan-400/5">
            <button
              type="button"
              onClick={onClose}
              className="cp-btn text-slate-500 hover:text-white px-4 py-2"
            >
              [ Cancel ]
            </button>
            <button
              type="submit"
              className="cp-btn flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 px-6 py-3 hover:bg-cyan-400 hover:text-black shadow-[0_0_15px_rgba(0,245,255,0.1)] transition-all active:scale-95"
              disabled={!selectedPlaylist || isLoading}
            >
              {isLoading ? (
                <Loader className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              Add to Playlist
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default AddToPlaylist;
