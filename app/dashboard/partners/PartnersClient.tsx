"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  ChevronDown,
  ChevronUp,
  Edit2,
  ExternalLink,
  Loader2,
  MapPin,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import SectionForm from "./SectionForm";
import PartnerForm from "./PartnerForm";
import type { SectionType, PartnerType } from "./page";

type Modal =
  | { type: "newSection" }
  | { type: "editSection"; section: SectionType }
  | { type: "newPartner"; sectionId: string; sectionTitle: string }
  | { type: "editPartner"; partner: PartnerType }
  | null;

type DeleteTarget =
  | { type: "section"; id: string; title: string }
  | { type: "partner"; id: string; name: string }
  | null;

export default function PartnersClient({ initialSections }: { initialSections: SectionType[] }) {
  const router = useRouter();
  const [modal, setModal] = useState<Modal>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);

  function toggleExpand(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function closeModal() { setModal(null); }

  function onSuccess() {
    closeModal();
    router.refresh();
  }

  async function toggleSectionActive(section: SectionType) {
    setBusy(`section-${section._id}`);
    try {
      await fetch(`/api/v1/partner-sections/${section._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !section.isActive }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function togglePartnerActive(partner: PartnerType) {
    setBusy(`partner-${partner._id}`);
    try {
      await fetch(`/api/v1/partners/${partner._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !partner.isActive }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setBusy(`delete-${deleteTarget.id}`);
    try {
      const url =
        deleteTarget.type === "section"
          ? `/api/v1/partner-sections/${deleteTarget.id}`
          : `/api/v1/partners/${deleteTarget.id}`;
      await fetch(url, { method: "DELETE" });
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  return (
    <>
      {/* Top action bar */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-stone-500">
          Manage partner sections and individual partners displayed on the public site.
        </p>
        <button onClick={() => setModal({ type: "newSection" })} className="btn btn-primary">
          <Plus className="h-4 w-4" /> New Section
        </button>
      </div>

      {/* Section list */}
      {initialSections.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-stone-200 py-16 text-center">
          <p className="text-stone-400">No partner sections yet.</p>
          <button
            onClick={() => setModal({ type: "newSection" })}
            className="mt-4 btn btn-primary"
          >
            Create First Section
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {initialSections.map((section) => {
            const isExpanded = expanded.has(section._id);
            return (
              <div
                key={section._id}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
              >
                {/* Section header */}
                <div className="flex items-center gap-3 px-5 py-4">
                  <button
                    onClick={() => toggleExpand(section._id)}
                    className="shrink-0 grid h-8 w-8 place-items-center rounded-lg text-stone-500 hover:bg-stone-100 transition"
                  >
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-semibold text-stone-900">{section.title}</h3>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${section.isActive ? "bg-emerald-100 text-emerald-700" : "bg-stone-100 text-stone-500"}`}>
                        {section.isActive ? "Active" : "Hidden"}
                      </span>
                      <span className="text-xs text-stone-400">
                        {section.partners.length} partner{section.partners.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                    {section.description && (
                      <p className="mt-0.5 text-xs text-stone-500 truncate">{section.description}</p>
                    )}
                  </div>

                  {/* Section actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => toggleSectionActive(section)}
                      disabled={busy === `section-${section._id}`}
                      title={section.isActive ? "Hide section" : "Show section"}
                      className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition disabled:opacity-50"
                    >
                      {busy === `section-${section._id}` ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <span className="text-xs font-bold">{section.isActive ? "off" : "on"}</span>
                      )}
                    </button>
                    <button
                      onClick={() => setModal({ type: "editSection", section })}
                      className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition"
                      title="Edit section"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget({ type: "section", id: section._id, title: section.title })}
                      className="grid h-8 w-8 place-items-center rounded-lg text-stone-400 hover:bg-red-50 hover:text-red-600 transition"
                      title="Delete section"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Expanded partner grid */}
                {isExpanded && (
                  <div className="border-t border-stone-100 bg-stone-50 px-5 py-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">Partners</p>
                      <button
                        onClick={() => setModal({ type: "newPartner", sectionId: section._id, sectionTitle: section.title })}
                        className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add Partner
                      </button>
                    </div>

                    {section.partners.length === 0 ? (
                      <p className="py-6 text-center text-sm text-stone-400">No partners yet. Add the first one.</p>
                    ) : (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                        {section.partners.map((partner) => (
                          <PartnerCard
                            key={partner._id}
                            partner={partner}
                            busy={busy}
                            onToggle={() => togglePartnerActive(partner)}
                            onEdit={() => setModal({ type: "editPartner", partner })}
                            onDelete={() => setDeleteTarget({ type: "partner", id: partner._id, name: partner.name })}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal overlay */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
              <h2 className="font-semibold text-stone-900">
                {modal.type === "newSection" && "New Partner Section"}
                {modal.type === "editSection" && "Edit Section"}
                {modal.type === "newPartner" && `Add Partner to "${modal.sectionTitle}"`}
                {modal.type === "editPartner" && "Edit Partner"}
              </h2>
              <button onClick={closeModal} className="grid h-7 w-7 place-items-center rounded-full text-stone-400 hover:bg-stone-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-y-auto px-6 py-5">
              {(modal.type === "newSection" || modal.type === "editSection") && (
                <SectionForm
                  section={modal.type === "editSection" ? modal.section : undefined}
                  onSuccess={onSuccess}
                  onCancel={closeModal}
                />
              )}
              {(modal.type === "newPartner" || modal.type === "editPartner") && (
                <PartnerForm
                  sectionId={modal.type === "newPartner" ? modal.sectionId : modal.partner.sectionId}
                  partner={modal.type === "editPartner" ? modal.partner : undefined}
                  onSuccess={onSuccess}
                  onCancel={closeModal}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="font-semibold text-stone-900">Confirm Delete</h2>
            <p className="mt-2 text-sm text-stone-600">
              {deleteTarget.type === "section"
                ? <>Delete section <strong>"{deleteTarget.title}"</strong>? All partners in this section will also be permanently deleted.</>
                : <>Delete partner <strong>"{deleteTarget.name}"</strong>? This cannot be undone.</>}
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setDeleteTarget(null)} className="btn btn-ghost">Cancel</button>
              <button
                onClick={confirmDelete}
                disabled={busy === `delete-${deleteTarget.id}`}
                className="btn bg-red-600 text-white hover:bg-red-700"
              >
                {busy === `delete-${deleteTarget.id}` ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function PartnerCard({
  partner,
  busy,
  onToggle,
  onEdit,
  onDelete,
}: {
  partner: PartnerType;
  busy: string | null;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className={`relative flex flex-col overflow-hidden rounded-xl border bg-white transition ${partner.isActive ? "border-stone-200" : "border-stone-200 opacity-60"}`}>
      {/* Logo */}
      <div className="relative flex h-24 items-center justify-center bg-stone-50 p-3">
        <Image
          src={partner.logoUrl}
          alt={partner.name}
          fill
          className="object-contain p-3"
          unoptimized
        />
        {!partner.isActive && (
          <span className="absolute top-1.5 right-1.5 rounded-full bg-stone-200 px-1.5 py-0.5 text-[10px] font-semibold text-stone-500">hidden</span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-0.5 px-2.5 py-2">
        <p className="truncate text-xs font-semibold text-stone-800">{partner.name}</p>
        {partner.location && (
          <p className="flex items-center gap-1 truncate text-[10px] text-stone-400">
            <MapPin className="h-2.5 w-2.5 shrink-0" /> {partner.location}
          </p>
        )}
        {partner.websiteUrl && (
          <a
            href={partner.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-[10px] text-emerald-600 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="h-2.5 w-2.5" /> Visit site
          </a>
        )}
      </div>

      {/* Actions */}
      <div className="flex border-t border-stone-100">
        <button
          onClick={onToggle}
          disabled={busy === `partner-${partner._id}`}
          title={partner.isActive ? "Hide" : "Show"}
          className="flex-1 py-1.5 text-[10px] font-semibold text-stone-400 hover:bg-stone-50 hover:text-stone-700 transition disabled:opacity-50"
        >
          {busy === `partner-${partner._id}` ? <Loader2 className="mx-auto h-3 w-3 animate-spin" /> : partner.isActive ? "Hide" : "Show"}
        </button>
        <button
          onClick={onEdit}
          className="flex-1 border-l border-stone-100 py-1.5 text-[10px] font-semibold text-stone-400 hover:bg-stone-50 hover:text-stone-700 transition"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="flex-1 border-l border-stone-100 py-1.5 text-[10px] font-semibold text-stone-400 hover:bg-red-50 hover:text-red-600 transition"
        >
          Del
        </button>
      </div>
    </div>
  );
}
