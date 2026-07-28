"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Edit2, Plus, Trash2, EyeOff, Eye } from "lucide-react";
import { type StoryType } from "./page";
import StoryForm from "./StoryForm";

interface Props {
  initialStories: StoryType[];
}

function youtubeThumbnail(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export default function VolunteerStoriesClient({ initialStories }: Props) {
  const router                        = useRouter();
  const [showModal, setShowModal]     = useState(false);
  const [editStory, setEditStory]     = useState<StoryType | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<StoryType | null>(null);
  const [deleting, setDeleting]       = useState(false);
  const [togglingId, setTogglingId]   = useState<string | null>(null);

  function openAdd() {
    setEditStory(undefined);
    setShowModal(true);
  }

  function openEdit(s: StoryType) {
    setEditStory(s);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditStory(undefined);
  }

  function handleSuccess() {
    closeModal();
    router.refresh();
  }

  async function toggleActive(story: StoryType) {
    setTogglingId(story._id);
    await fetch(`/api/v1/volunteer-stories/${story._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !story.isActive }),
    });
    setTogglingId(null);
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    await fetch(`/api/v1/volunteer-stories/${deleteTarget._id}`, { method: "DELETE" });
    setDeleting(false);
    setDeleteTarget(null);
    router.refresh();
  }

  const active   = initialStories.filter((s) => s.isActive);
  const inactive = initialStories.filter((s) => !s.isActive);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Volunteer Stories</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {initialStories.length} total · {active.length} active
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          Add Story
        </button>
      </div>

      {/* Grid */}
      {initialStories.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg font-medium">No volunteer stories yet</p>
          <p className="text-sm mt-1">Click &ldquo;Add Story&rdquo; to upload the first video.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {initialStories.map((story) => (
            <div
              key={story._id}
              className={`rounded-xl overflow-hidden border shadow-sm flex flex-col ${
                story.isActive ? "border-gray-200 bg-white" : "border-gray-200 bg-gray-50 opacity-60"
              }`}
            >
              {/* Thumbnail */}
              <div className="relative w-full aspect-video bg-black">
                <Image
                  src={youtubeThumbnail(story.videoId)}
                  alt={story.volunteerName}
                  fill
                  className="object-cover"
                />
                {!story.isActive && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-white text-xs font-semibold bg-gray-700/80 px-2 py-1 rounded">HIDDEN</span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-3 flex flex-col flex-1">
                <p className="text-sm font-semibold text-gray-900 truncate">{story.volunteerName}</p>
                {story.role && <p className="text-xs text-emerald-600 font-medium truncate">{story.role}</p>}
                {story.description && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{story.description}</p>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => openEdit(story)}
                    className="flex items-center gap-1 text-xs text-gray-600 hover:text-emerald-700 font-medium"
                  >
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => toggleActive(story)}
                    disabled={togglingId === story._id}
                    className="flex items-center gap-1 text-xs text-gray-600 hover:text-blue-600 font-medium ml-auto"
                  >
                    {story.isActive ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {story.isActive ? "Hide" : "Show"}
                  </button>
                  <button
                    onClick={() => setDeleteTarget(story)}
                    className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editStory ? "Edit Story" : "Add Volunteer Story"}
              </h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
            </div>
            <div className="px-6 py-5">
              <StoryForm story={editStory} onSuccess={handleSuccess} />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Story?</h3>
            <p className="text-sm text-gray-600 mb-5">
              This will permanently remove <strong>{deleteTarget.volunteerName}</strong>&apos;s story.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
