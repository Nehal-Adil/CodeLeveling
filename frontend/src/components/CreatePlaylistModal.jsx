import React from "react";
import { useForm } from "react-hook-form";
import { X } from "lucide-react";
import { motion } from "motion/react";

function CreatePlaylistModal({ isOpen, onClose, onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const handleFormSubmit = async (data) => {
    await onSubmit(data);
    reset();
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
              Create New <span className="text-cyan-400">Playlist</span>
            </h3>
            <p className="text-[9px] jbm text-cyan-400/40 uppercase tracking-[2px]">
              System // Object // Creator
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-cyan-400/50 hover:text-poppy hover:rotate-90 transition-all duration-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="p-8 space-y-6 jbm"
        >
          {/* Playlist Name Input */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[2px] text-cyan-400/60 block">
              Playlist Name _
            </label>
            <input
              type="text"
              className="cp-input w-full px-4 py-3 focus:bg-cyan-400/5"
              placeholder="e.g., Dynamic Programming Mastery"
              {...register("name", { required: "Playlist name is required" })}
            />
            {errors.name && (
              <p className="text-[10px] text-poppy mt-1 flex items-center gap-1 uppercase">
                <span className="animate-pulse">●</span> {errors.name.message}
              </p>
            )}
          </div>

          {/* Description Area */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[2px] text-cyan-400/60 block">
              Description _
            </label>
            <textarea
              className="cp-input w-full h-28 px-4 py-3 resize-none focus:bg-cyan-400/5 cp-scroll"
              placeholder="Enter playlist description..."
              {...register("description")}
            />
          </div>

          {/* Action Buttons */}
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
              className="cp-btn bg-cyan-400/10 border border-cyan-400/40 text-cyan-400 px-6 py-2 hover:bg-cyan-400 hover:text-black shadow-[0_0_15px_rgba(0,245,255,0.1)] transition-all active:scale-95"
            >
              CREATE PLAYLIST
            </button>
          </div>
        </form>

        {/* Corner Accents */}
        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-cyan-400/20 m-1 pointer-events-none" />
      </motion.div>
    </div>
  );
}

export default CreatePlaylistModal;
