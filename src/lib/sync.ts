"use client";

/**
 * Keeps a signed-in reader's progress, patient log, notebook and level in their account,
 * so they survive a cleared browser and follow them to another device.
 * Without an account, everything stays in this browser only, as before.
 *
 * Rule per item: if this browser has not changed it since the last sync, take the account's copy
 * (so a deletion made on another device sticks). If both changed, merge: log entries by id,
 * progress topics by most recent, notebook and enquiry keys by union. Then save the result to both.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export const SYNCED = {
  progress: "ibnsina.progress.v1",
  log: "ibnsina.log.v1",
  enquiry: "ibnsina.enquiry.v1",
  notebook: "ibnsina.notebook.v1",
  level: "ibnsina.level",
} as const;
export type SyncKey = keyof typeof SYNCED;
const META = "ibnsina.sync.v1";
const EVENTS: Record<SyncKey, string> = { progress: "ibnsina-progress", log: "ibnsina-notes", enquiry: "ibnsina-notes", notebook: "ibnsina-notes", level: "ibnsina-level" };

type Meta = { user?: string; seen: Partial<Record<SyncKey, string>> };
const readMeta = (): Meta => {
  try {
    return JSON.parse(localStorage.getItem(META) ?? "") as Meta;
  } catch {
    return { seen: {} };
  }
};
const writeMeta = (m: Meta) => localStorage.setItem(META, JSON.stringify(m));
const parse = (raw: string | null): unknown => {
  if (raw === null) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
};
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function merge(key: SyncKey, local: unknown, remote: unknown): unknown {
  if (local === null || local === undefined) return remote;
  if (remote === null || remote === undefined) return local;
  if (key === "log" && Array.isArray(local) && Array.isArray(remote)) {
    const byId = new Map<string, unknown>();
    for (const e of [...remote, ...local]) if (isObj(e) && typeof e.id === "string") byId.set(e.id, e);
    return [...byId.values()].sort((a, b) => String((b as { date?: string }).date ?? "").localeCompare(String((a as { date?: string }).date ?? "")));
  }
  if (key === "progress" && isObj(local) && isObj(remote) && isObj(local.topics) && isObj(remote.topics)) {
    const topics: Record<string, unknown> = { ...remote.topics };
    for (const [slug, t] of Object.entries(local.topics)) {
      const r = topics[slug];
      const when = (x: unknown) => (isObj(x) && typeof x.lastReview === "string" ? x.lastReview : "");
      topics[slug] = !r || when(t) >= when(r) ? t : r;
    }
    return { ...remote, ...local, topics };
  }
  if (isObj(local) && isObj(remote)) return { ...remote, ...local };
  return local;
}

const write = (key: SyncKey, value: unknown) => {
  const raw = typeof value === "string" ? value : JSON.stringify(value);
  localStorage.setItem(SYNCED[key], raw);
  window.dispatchEvent(new Event(EVENTS[key]));
  return raw;
};

/** Pull from the account, reconcile with this browser, push back. */
export async function syncAll(supabase: SupabaseClient, userId: string) {
  const meta = readMeta();
  const fresh = meta.user !== userId;
  const { data, error } = await supabase.from("user_store").select("key,value");
  if (error) throw error;
  const remote = new Map((data ?? []).map((r: { key: SyncKey; value: unknown }) => [r.key, r.value]));
  const seen: Meta["seen"] = {};
  const rows: { user_id: string; key: SyncKey; value: unknown }[] = [];
  for (const key of Object.keys(SYNCED) as SyncKey[]) {
    const raw = localStorage.getItem(SYNCED[key]);
    const local = parse(raw);
    const r = remote.has(key) ? remote.get(key) : null;
    const untouched = !fresh && raw === (meta.seen[key] ?? null);
    const next = untouched && r !== null ? r : merge(key, local, r);
    if (next === null || next === undefined) continue;
    seen[key] = write(key, next);
    rows.push({ user_id: userId, key, value: next });
  }
  if (rows.length) {
    const { error: e2 } = await supabase.from("user_store").upsert(rows);
    if (e2) throw e2;
  }
  writeMeta({ user: userId, seen });
}

/** Save one item after a local change. */
export async function pushOne(supabase: SupabaseClient, userId: string, key: SyncKey) {
  const raw = localStorage.getItem(SYNCED[key]);
  if (raw === null) return;
  const { error } = await supabase.from("user_store").upsert({ user_id: userId, key, value: parse(raw), updated_at: new Date().toISOString() });
  if (error) throw error;
  const meta = readMeta();
  writeMeta({ user: userId, seen: { ...meta.seen, [key]: raw } });
}
