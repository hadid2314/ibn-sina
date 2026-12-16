"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { pushOne, syncAll, type SyncKey } from "@/lib/sync";

const map: [string, SyncKey[]][] = [
  ["ibnsina-progress", ["progress"]],
  ["ibnsina-notes", ["log", "enquiry", "notebook"]],
  ["ibnsina-level", ["level"]],
];

/** While a reader is signed in, keep their saved work in step with their account. Does nothing otherwise. */
export default function AccountSync() {
  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    let userId: string | null = null;
    let syncing = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const pending = new Set<SyncKey>();

    const start = async (id: string) => {
      userId = id;
      syncing = true;
      try {
        await syncAll(supabase, id);
        window.dispatchEvent(new Event("ibnsina-synced"));
      } catch {
        // Offline or not set up: the browser copy stays as it is and we try again next time.
      } finally {
        syncing = false;
      }
    };
    const flush = () => {
      if (!userId) return;
      const keys = [...pending];
      pending.clear();
      keys.forEach((k) => pushOne(supabase, userId!, k).catch(() => pending.add(k)));
    };
    const handlers = map.map(([ev, keys]) => {
      const h = () => {
        if (!userId || syncing) return;
        keys.forEach((k) => pending.add(k));
        clearTimeout(timer);
        timer = setTimeout(flush, 800);
      };
      window.addEventListener(ev, h);
      return [ev, h] as const;
    });

    supabase.auth.getUser().then(({ data }) => data.user && start(data.user.id));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session?.user && session.user.id !== userId) start(session.user.id);
      if (event === "SIGNED_OUT") userId = null;
    });
    return () => {
      handlers.forEach(([ev, h]) => window.removeEventListener(ev, h));
      data.subscription.unsubscribe();
      clearTimeout(timer);
    };
  }, []);
  return null;
}
