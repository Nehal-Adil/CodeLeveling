import React, { useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import DiffBadge from "./ui/DiffBadge";
import TagPill from "./ui/TagPill";
import { useAuthStore } from "../store/useAuthStore";
import { useActionStore } from "../store/useAction";
import { usePlaylistStore } from "../store/usePlaylistStore";
import {
  Bookmark,
  PencilIcon,
  TrashIcon,
  Plus,
  Loader2,
  Search,
  LayoutGrid,
  BookOpen,
  Trophy,
  ChevronLeft,
  ChevronRight,
  User,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import CreatePlaylistModal from "./CreatePlaylistModal";
import AddToPlaylist from "./AddToPlaylist";

function ProblemsPage({ problems }) {
  const { authUser } = useAuthStore();
  const { isDeletingProblem, onDeleteProblem } = useActionStore();
  const { createPlaylist } = usePlaylistStore();

  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState("ALL");
  const [topicFilter, setTopicFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateModalOpen, setCreateModal] = useState(false);
  const [isAddModalOpen, setAddModal] = useState(false);
  const [selectedProblemId, setSelectedId] = useState(null);

  const ITEMS_PER_PAGE = 8;

  // Derive all unique tags
  const allTags = useMemo(() => {
    if (!Array.isArray(problems)) return [];
    const s = new Set();
    problems.forEach((p) => p.tags?.forEach((t) => s.add(t)));
    return Array.from(s);
  }, [problems]);

  // Filtered list
  const filtered = useMemo(() => {
    return (problems || [])
      .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
      .filter((p) =>
        diffFilter === "ALL" ? true : p.difficulty === diffFilter,
      )
      .filter((p) =>
        topicFilter === "ALL" ? true : p.tags?.includes(topicFilter),
      );
  }, [problems, search, diffFilter, topicFilter]);

  // Stats
  const solved = useMemo(
    () =>
      (problems || []).filter((p) =>
        p.solvedBy?.some((u) => u.userId === authUser?.id),
      ).length,
    [problems, authUser],
  );
  const attempted = useMemo(
    () =>
      (problems || []).filter(
        (p) =>
          p.attemptedBy?.some((u) => u.userId === authUser?.id) &&
          !p.solvedBy?.some((u) => u.userId === authUser?.id),
      ).length,
    [problems, authUser],
  );
  const total = (problems || []).length;

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = useMemo(
    () =>
      filtered.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE,
      ),
    [filtered, currentPage],
  );

  // Reset page on filter change
  const handleSearch = (v) => {
    setSearch(v);
    setCurrentPage(1);
  };
  const handleDiff = (v) => {
    setDiffFilter(v);
    setCurrentPage(1);
  };
  const handleTopic = (v) => {
    setTopicFilter(v);
    setCurrentPage(1);
  };

  const handleAddToPlaylist = (id) => {
    setSelectedId(id);
    setAddModal(true);
  };

  return (
    <>
      <div className="relative flex h-screen overflow-hidden font-jetbrains-mono bg-[#080d1a] text-[#e8f4ff] w-full max-w-[90%] mx-auto">
        {/* Sidebar */}
        <div className="relative z-1">
          <Sidebar
            authUser={authUser}
            topicFilter={topicFilter}
            setTopicFilter={handleTopic}
            diffFilter={diffFilter}
            setDiffFilter={handleDiff}
            allTags={allTags}
            solved={solved}
            attempted={attempted}
            total={total}
          />
        </div>

        {/* Main content */}
        <main className="relative flex flex-1 flex-col overflow-hidden z-1">
          {/* Title */}
          <div className="flex items-center justify-between px-7 py-4 border-b border-[rgba(0,245,255,0.08)] bg-black/20 shrink-0">
            <div>
              <h1 className="orf text-lg font-black text-slate-100 tracking-[1px]">
                Problems
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="jbm text-xs text-slate-400 tracking-[1px]">
                {filtered.length} results
              </div>
              <button
                onClick={() => setCreateModal(true)}
                className="flex items-center gap-6 px-4 py-2 bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.3)] text-cyan-400 rounded-sm text-xs tracking-[1.5px] uppercase cursor-pointer transition-colors hover:bg-[rgba(0,245,255,0.14)]"
                style={{
                  clipPath:
                    "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
                }}
              >
                <Plus size={12} />
                Create Playlist
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="py-2 px-7 border-b border-[rgba(0,245,255,0.06)] shrink-0">
            <div style={{ position: "relative", maxWidth: 400 }}>
              <Search
                size={12}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-cyan-500"
              />
              <input
                className="cp-input w-full py-2 pl-8"
                type="text"
                placeholder="Search problems..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          <div className="cp-scroll flex-1 overflow-y-auto py-0 px-7">
            <table className="w-full border-collapse">
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(0,245,255,0.08)" }}>
                  {["✓", "Title", "Tags", "Difficulty", "Actions"].map((h) => (
                    <th
                      key={h}
                      className="sticky top-0 px-2.5 py-3 text-left font-jetbrains-mono text-xs font-medium uppercase bg-[#080d1a] border-b border-[rgba(0,245,255,0.08)] text-cyan-500/50"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.length > 0 ? (
                  paginated.map((problem, idx) => {
                    const isSolved = problem.solvedBy?.some(
                      (u) => u.userId === authUser?.id,
                    );
                    return (
                      <tr
                        key={problem.id}
                        className="cp-row border-b border-[rgba(0,245,255,0.04)]"
                        style={{
                          background: isSolved
                            ? "rgba(34,197,94,0.02)"
                            : "transparent",
                        }}
                      >
                        {/* Solved */}
                        <td className="px-2.5 py-3 w-9">
                          <div
                            className="w-4 h-4 flex justify-center items-center rounded-xs"
                            style={{
                              border: isSolved
                                ? "1px solid #22c55e"
                                : "1px solid rgba(0,245,255,0.15)",
                              background: isSolved
                                ? "rgba(34,197,94,0.12)"
                                : "transparent",
                            }}
                          >
                            {isSolved && (
                              <div
                                style={{
                                  width: 7,
                                  height: 7,
                                  background: "#22c55e",
                                  borderRadius: 1,
                                }}
                              />
                            )}
                          </div>
                        </td>

                        {/* Title */}
                        <td className="px-2.5 py-3">
                          <Link
                            to={`/problem/${problem.id}`}
                            className={`font-jetbrains-mono text-xs no-underline tracking-[0.5px] transition-all hover:text-[#00f5ff] hover:underline hover:underline-offset-[3px] ${isSolved ? "text-green-500/80" : "text-[#c8dce8]"}`}
                          >
                            {problem.title}
                          </Link>
                        </td>

                        {/* Tags */}
                        <td className="px-2.5 py-3">
                          <div className="flex flex-wrap gap-1">
                            {(problem.tags || []).map((tag, i) => (
                              <TagPill key={i} label={tag} />
                            ))}
                          </div>
                        </td>

                        {/* Difficulty */}
                        <td className="px-2.5 py-3">
                          <DiffBadge diff={problem.difficulty} />
                        </td>

                        {/* Actions */}
                        <td className="px-2.5 py-3">
                          <div className="flex items-center gap-2">
                            {authUser?.role === "ADMIN" && (
                              <>
                                <button
                                  className="cp-btn cp-btn-danger flex items-center justify-center w-7 h-7 rounded-sm border border-red-500/80 text-red-500/80 cursor-pointer"
                                  onClick={() => onDeleteProblem(problem.id)}
                                >
                                  {isDeletingProblem ? (
                                    <Loader2
                                      size={11}
                                      className="animate-spin"
                                    />
                                  ) : (
                                    <TrashIcon size={11} />
                                  )}
                                </button>
                                <button
                                  className="cp-btn cp-btn-warn flex items-center justify-center w-7 h-7 rounded-sm border border-amber-500/80 text-amber-500/80 cursor-not-allowed"
                                  disabled
                                >
                                  <PencilIcon size={11} />
                                </button>
                              </>
                            )}
                            <button
                              className="cp-btn cp-btn-save flex items-center gap-2 px-2.5 py-1.5 text-[10px] rounded-sm border border-cyan-500/80 text-cyan-500/80 cursor-pointer"
                              onClick={() => handleAddToPlaylist(problem.id)}
                            >
                              <Bookmark size={11} />
                              <span className="inline">Save</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      style={{ padding: "48px", textAlign: "center" }}
                    >
                      <div className="orf text-sm text-cyan-500/50 tracking-[1px]">
                        NO PROBLEMS FOUND
                      </div>
                      <div
                        className="jbm"
                        style={{
                          fontSize: 10,
                          color: "rgba(160,196,224,0.25)",
                          marginTop: 6,
                          letterSpacing: 1,
                        }}
                      >
                        Try adjusting your filters
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-7 py-3 border-t border-[rgba(0,245,255,0.08)] bg-black/20 shrink-0">
            <div className="jbm text-[10px] text-cyan-500/50 tracking-[1px]">
              PAGE {currentPage} / {totalPages} &nbsp;·&nbsp; {filtered.length}{" "}
              TOTAL
            </div>
            <div className="flex gap-2">
              <button
                className="cp-page-btn flex items-center gap-1 px-3 py-1.5 text-[10px] rounded-sm border border-[rgba(0,245,255,0.15)] text-[rgba(0,245,255,0.5)] bg-transparent cursor-pointer"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                <ChevronLeft size={11} /> Prev
              </button>
              <button
                className="cp-page-btn flex items-center gap-1 px-3 py-1.5 text-[10px] rounded-sm border border-[rgba(0,245,255,0.15)] text-[rgba(0,245,255,0.5)] bg-transparent cursor-pointer"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next <ChevronRight size={11} />
              </button>
            </div>
          </div>
        </main>
      </div>

      <CreatePlaylistModal
        isOpen={isCreateModalOpen}
        onClose={() => setCreateModal(false)}
        onSubmit={async (data) => await createPlaylist(data)}
      />
      <AddToPlaylist
        isOpen={isAddModalOpen}
        onClose={() => setAddModal(false)}
        problemId={selectedProblemId}
      />
    </>
  );
}

export default ProblemsPage;
