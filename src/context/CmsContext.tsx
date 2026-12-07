"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { DEFAULT_SITE_CONTENT } from "@/config/defaultContent";
import type { PhoneLead, SiteContent } from "@/types/cms";

interface CmsContextValue {
  content: SiteContent;
  isAdmin: boolean;
  isLoading: boolean;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  saveStatus: string | null;
  passwordModalOpen: boolean;
  openPasswordModal: () => void;
  closePasswordModal: () => void;
  unlockAdmin: (password: string) => boolean;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  uploadImage: (file: File, folder?: string) => Promise<string>;
  saveChanges: () => Promise<boolean>;
  saveAndExit: () => Promise<void>;
  discardAndExit: () => Promise<void>;
  leads: PhoneLead[];
  unreadLeadsCount: number;
  leadsModalOpen: boolean;
  openLeadsModal: () => void;
  closeLeadsModal: () => void;
  refreshLeads: () => Promise<void>;
  markLeadsRead: () => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [leads, setLeads] = useState<PhoneLead[]>([]);
  const [leadsModalOpen, setLeadsModalOpen] = useState(false);

  const refreshLeads = useCallback(async (pw?: string) => {
    const pass = pw || adminPassword || "1993";
    try {
      const res = await fetch(`/api/leads?t=${Date.now()}`, {
        headers: { "x-admin-password": pass },
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.leads)) {
          setLeads(data.leads);
        }
      }
    } catch {
      // Ignore network errors
    }
  }, [adminPassword]);

  const markLeadsRead = useCallback(async () => {
    setLeads((prev) => prev.map((l) => ({ ...l, unread: false })));
    try {
      await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: adminPassword || "1993",
          action: "markAllRead",
        }),
      });
    } catch {
      // Ignore
    }
  }, [adminPassword]);

  const deleteLead = useCallback(
    async (id: string) => {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      try {
        await fetch("/api/leads", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            password: adminPassword || "1993",
            action: "delete",
            id,
          }),
        });
      } catch {
        // Ignore
      }
    },
    [adminPassword]
  );

  const openLeadsModal = useCallback(async () => {
    setLeadsModalOpen(true);
    await refreshLeads();
    if (leads.some((l) => l.unread)) {
      await markLeadsRead();
    }
  }, [leads, refreshLeads, markLeadsRead]);

  const closeLeadsModal = useCallback(() => {
    setLeadsModalOpen(false);
  }, []);

  const loadFromCloudinary = useCallback(async () => {
    try {
      const res = await fetch(`/api/cms?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.content) {
          setContent(data.content);
        }
      }
    } catch {
      // Keep DEFAULT_SITE_CONTENT on network fallback
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFromCloudinary();
  }, [loadFromCloudinary]);

  const openPasswordModal = useCallback(() => {
    setPasswordModalOpen(true);
  }, []);

  const closePasswordModal = useCallback(() => {
    setPasswordModalOpen(false);
  }, []);

  const unlockAdmin = useCallback(
    (password: string) => {
      if (password.trim() === "1993") {
        setAdminPassword("1993");
        setIsAdmin(true);
        setPasswordModalOpen(false);
        setSaveStatus(null);
        refreshLeads("1993");
        return true;
      }
      return false;
    },
    [refreshLeads]
  );

  const updateContent = useCallback(
    (updater: (prev: SiteContent) => SiteContent) => {
      setContent((prev) => updater(prev));
      setHasUnsavedChanges(true);
      setSaveStatus(null);
    },
    []
  );

  const uploadImage = useCallback(
    async (file: File, folder = "nestovilla_ecr"): Promise<string> => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      formData.append("password", adminPassword || "1993");

      const res = await fetch("/api/cloudinary/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data?.url) {
        throw new Error(data?.error || "Image upload failed");
      }
      return data.url as string;
    },
    [adminPassword]
  );

  const saveChanges = useCallback(async (): Promise<boolean> => {
    setIsSaving(true);
    setSaveStatus("Saving to Cloudinary...");
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: adminPassword || "1993",
          content,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setSaveStatus(data?.error || "Save failed");
        return false;
      }
      setHasUnsavedChanges(false);
      setSaveStatus("Saved to Cloudinary");
      return true;
    } catch {
      setSaveStatus("Network error while saving");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [adminPassword, content]);

  const saveAndExit = useCallback(async () => {
    const ok = await saveChanges();
    if (ok) {
      setIsAdmin(false);
    }
  }, [saveChanges]);

  const discardAndExit = useCallback(async () => {
    await loadFromCloudinary();
    setHasUnsavedChanges(false);
    setIsAdmin(false);
    setSaveStatus(null);
  }, [loadFromCloudinary]);

  const unreadLeadsCount = leads.filter((l) => l.unread).length;

  return (
    <CmsContext.Provider
      value={{
        content,
        isAdmin,
        isLoading,
        isSaving,
        hasUnsavedChanges,
        saveStatus,
        passwordModalOpen,
        openPasswordModal,
        closePasswordModal,
        unlockAdmin,
        updateContent,
        uploadImage,
        saveChanges,
        saveAndExit,
        discardAndExit,
        leads,
        unreadLeadsCount,
        leadsModalOpen,
        openLeadsModal,
        closeLeadsModal,
        refreshLeads,
        markLeadsRead,
        deleteLead,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used within a CmsProvider");
  }
  return ctx;
}
