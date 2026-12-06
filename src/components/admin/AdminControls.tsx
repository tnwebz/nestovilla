"use client";

import React, { useRef, useState } from "react";
import {
  Camera,
  Check,
  KeyRound,
  Loader2,
  LogOut,
  Pencil,
  Phone,
  RefreshCw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useCms } from "@/context/CmsContext";

/**
 * Triple-click password modal + floating Save & Exit Admin bar
 */
export function AdminOverlayUI() {
  const {
    isAdmin,
    isSaving,
    hasUnsavedChanges,
    saveStatus,
    passwordModalOpen,
    closePasswordModal,
    unlockAdmin,
    saveChanges,
    saveAndExit,
    discardAndExit,
    leads,
    leadsModalOpen,
    closeLeadsModal,
    refreshLeads,
    deleteLead,
  } = useCms();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = unlockAdmin(password);
    if (!ok) {
      setError("Incorrect password. Please try again.");
    } else {
      setPassword("");
      setError("");
    }
  };

  return (
    <>
      {/* Password Modal (triggered by triple-clicking centered logo) */}
      {passwordModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin Access"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#352D25]/60 px-6 backdrop-blur-xs"
        >
          <div className="stationery-card relative w-full max-w-sm border border-[#E6D6BC] p-7 text-[#352D25] shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setPassword("");
                setError("");
                closePasswordModal();
              }}
              aria-label="Close admin login"
              className="absolute right-4 top-4 text-[#858A53] hover:text-[#42452C]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-[#A46B43]">
              <KeyRound className="h-4 w-4" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
                ON-PAGE CMS
              </span>
            </div>

            <h3 className="mt-2 font-handwritten text-4xl text-[#42452C]">
              Admin Access
            </h3>
            <p className="mt-1 font-serif-luxury text-xs text-[#352D25]/80">
              Enter your password to edit images and text directly on the page.
            </p>

            <form onSubmit={handleUnlock} className="mt-5 space-y-4">
              <input
                type="password"
                autoFocus
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter password"
                className="w-full rounded-sm border border-[#E6D6BC] bg-[#F2E8D8]/60 px-4 py-2.5 font-serif-luxury text-sm text-[#352D25] focus:border-[#42452C] focus:outline-none"
              />
              {error && (
                <p className="text-xs text-[#A46B43]" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="w-full rounded-md bg-[#42452C] py-2.5 font-serif-luxury text-xs uppercase tracking-[0.18em] text-[#FAF5EB] transition-colors hover:bg-[#A46B43]"
              >
                Enable Admin View
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Admin Control Bar (visible only in Admin Mode) */}
      {isAdmin && (
        <div className="fixed bottom-5 left-5 z-[80] flex flex-wrap items-center gap-2.5 rounded-full border border-[#E6D6BC] bg-[#352D25]/95 px-4 py-2 text-[#FAF5EB] shadow-[0_14px_34px_rgba(0,0,0,0.3)] backdrop-blur-xs">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E6D6BC]">
            <span className="h-2 w-2 rounded-full bg-[#25D366]" />
            Admin Mode
          </span>

          {saveStatus && (
            <span className="hidden font-mono text-[10px] text-[#FAF5EB]/80 sm:inline">
              &bull; {saveStatus}
            </span>
          )}

          <button
            type="button"
            disabled={isSaving}
            onClick={saveChanges}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#858A53] px-3.5 py-1.5 font-serif-luxury text-xs text-[#FAF5EB] transition-colors hover:bg-[#A46B43] disabled:opacity-60"
          >
            {isSaving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            <span>{hasUnsavedChanges ? "Save" : "Saved"}</span>
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={saveAndExit}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EB] px-3.5 py-1.5 font-serif-luxury text-xs font-medium text-[#352D25] transition-colors hover:bg-[#E6D6BC] disabled:opacity-60"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Save &amp; Exit</span>
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={discardAndExit}
            title="Discard unsaved changes and exit"
            className="inline-flex items-center gap-1 rounded-full border border-[#FAF5EB]/25 px-3 py-1.5 font-serif-luxury text-xs text-[#FAF5EB]/85 transition-colors hover:bg-white/10"
          >
            <LogOut className="h-3 w-3" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      )}

      {/* Leads Modal (Admin Mode only) */}
      {isAdmin && leadsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Captured Visitor Leads"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#352D25]/65 px-5 backdrop-blur-xs"
          onClick={closeLeadsModal}
        >
          <div
            className="stationery-card relative max-h-[82vh] w-full max-w-md overflow-hidden border border-[#E6D6BC] p-6 text-[#352D25] shadow-[0_24px_56px_rgba(53,45,37,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6D6BC] pb-3">
              <div>
                <h3 className="font-handwritten text-3xl text-[#42452C]">
                  Visitor Leads
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858A53]">
                  {leads.length} {leads.length === 1 ? "Number" : "Numbers"} Captured
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => refreshLeads()}
                  aria-label="Refresh leads"
                  title="Refresh leads"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6D6BC] text-[#42452C] transition-colors hover:bg-[#E6D6BC]/40"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={closeLeadsModal}
                  aria-label="Close leads"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6D6BC] text-[#352D25] transition-colors hover:bg-[#E6D6BC]/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 max-h-[56vh] space-y-2.5 overflow-y-auto pr-1">
              {leads.length === 0 ? (
                <div className="rounded-sm border border-dashed border-[#E6D6BC] bg-[#F2E8D8]/40 px-4 py-8 text-center">
                  <p className="font-serif-luxury text-sm text-[#352D25]/75">
                    No phone numbers captured yet.
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#858A53]">
                    Numbers submitted in the Section 2 popup appear here.
                  </p>
                </div>
              ) : (
                leads.map((lead) => {
                  const telHref = `tel:${lead.phone.replace(/[^\d+]/g, "")}`;
                  const formattedDate = new Date(
                    lead.createdAt
                  ).toLocaleString("en-IN", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  });
                  return (
                    <div
                      key={lead.id}
                      className="flex items-center justify-between gap-3 rounded-sm border border-[#E6D6BC] bg-[#FAF5EB] px-3.5 py-2.5 shadow-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-serif-luxury text-base font-medium text-[#352D25]">
                          {lead.phone}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#858A53]">
                          {formattedDate}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <a
                          href={telHref}
                          aria-label={`Call ${lead.phone}`}
                          title={`Call ${lead.phone}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#42452C] text-[#FAF5EB] shadow-sm transition-colors hover:bg-[#A46B43]"
                        >
                          <Phone className="h-4 w-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => deleteLead(lead.id)}
                          aria-label={`Delete ${lead.phone}`}
                          title="Delete lead"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E6D6BC] text-[#352D25]/70 transition-colors hover:border-red-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * Inline Editable Text Component
 * - Client view: renders plain text cleanly.
 * - Admin view: click to edit inline with automatic newline support when `multiline` is true.
 */
export function EditableText({
  value,
  onChange,
  multiline = false,
  className = "",
}: {
  value: string;
  onChange: (next: string) => void;
  multiline?: boolean;
  className?: string;
}) {
  const { isAdmin } = useCms();
  const [editing, setEditing] = useState(false);

  if (!isAdmin) {
    if (multiline) {
      return (
        <>
          {value.split("\n").map((line, i, arr) => (
            <React.Fragment key={i}>
              {line}
              {i < arr.length - 1 && <br />}
            </React.Fragment>
          ))}
        </>
      );
    }
    return <>{value}</>;
  }

  if (editing) {
    if (multiline) {
      return (
        <textarea
          autoFocus
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setEditing(false)}
          onClick={(e) => e.stopPropagation()}
          className={`w-full rounded-sm border border-[#A46B43] bg-[#FAF5EB] px-2 py-1 text-base font-normal normal-case tracking-normal text-[#352D25] shadow-md focus:outline-none ${className}`}
        />
      );
    }
    return (
      <input
        type="text"
        autoFocus
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setEditing(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter") setEditing(false);
        }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full min-w-[140px] rounded-sm border border-[#A46B43] bg-[#FAF5EB] px-2 py-0.5 text-base font-normal normal-case tracking-normal text-[#352D25] shadow-md focus:outline-none ${className}`}
      />
    );
  }

  return (
    <span
      role="button"
      tabIndex={0}
      title="Click to edit text"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setEditing(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setEditing(true);
        }
      }}
      className="group/edit relative inline-block cursor-pointer rounded-sm border border-dashed border-[#A46B43]/65 px-1 transition-colors hover:bg-[#FAF5EB]/55"
    >
      {multiline
        ? value.split("\n").map((line, i, arr) => (
            <React.Fragment key={i}>
              {line}
              {i < arr.length - 1 && <br />}
            </React.Fragment>
          ))
        : value}
      <Pencil
        className="ml-1.5 inline-block h-3 w-3 text-[#A46B43] opacity-75"
        aria-hidden="true"
      />
    </span>
  );
}

/**
 * Floating Cloudinary Image Upload Trigger (only visible in Admin Mode)
 */
export function AdminImageButton({
  onUploaded,
  label = "Change Image",
  className = "",
}: {
  onUploaded: (url: string) => void;
  label?: string;
  className?: string;
}) {
  const { isAdmin, uploadImage } = useCms();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  if (!isAdmin) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      onUploaded(url);
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Failed to upload image to Cloudinary."
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        type="button"
        disabled={uploading}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          inputRef.current?.click();
        }}
        className={`inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EB] px-3 py-1.5 font-serif-luxury text-[11px] font-medium text-[#352D25] shadow-md transition-colors hover:bg-[#42452C] hover:text-[#FAF5EB] disabled:opacity-60 ${className}`}
      >
        {uploading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Camera className="h-3.5 w-3.5" />
        )}
        <span>{uploading ? "Uploading..." : label}</span>
      </button>
    </>
  );
}
