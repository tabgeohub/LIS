import { authVersion, type SessionStorage } from "./coordinatedSessionStore";

type Entry = { value: string; expiresAt: number };

export class MemorySessionStorage implements SessionStorage {
  private readonly sessions = new Map<string, Entry>();
  private readonly refreshLeases = new Map<string, Entry>();

  private current(entries: Map<string, Entry>, id: string): Entry | undefined {
    const entry = entries.get(id);
    if (!entry || entry.expiresAt > Date.now()) return entry;
    entries.delete(id);
    return undefined;
  }

  async read(id: string): Promise<string | null> {
    return this.current(this.sessions, id)?.value ?? null;
  }

  async write(id: string, expected: string, value: string, ttlMs: number): Promise<boolean> {
    const entry = this.current(this.sessions, id);
    const version = entry ? authVersion(JSON.parse(entry.value)) : "";
    if (version !== expected) return false;
    this.sessions.set(id, { value, expiresAt: Date.now() + ttlMs });
    return true;
  }

  async touch(id: string, ttlMs: number): Promise<void> {
    const entry = this.current(this.sessions, id);
    if (entry) entry.expiresAt = Date.now() + ttlMs;
  }

  async remove(id: string): Promise<string | null> {
    const entry = this.current(this.sessions, id);
    this.sessions.delete(id);
    return entry?.value ?? null;
  }

  async acquireRefresh(id: string, owner: string, ttlMs: number): Promise<boolean> {
    if (this.current(this.refreshLeases, id)) return false;
    this.refreshLeases.set(id, { value: owner, expiresAt: Date.now() + ttlMs });
    return true;
  }

  async releaseRefresh(id: string, owner: string): Promise<void> {
    if (this.current(this.refreshLeases, id)?.value === owner) this.refreshLeases.delete(id);
  }

  async replaceAuth(id: string, owner: string, previous: string, value: string): Promise<boolean> {
    const entry = this.current(this.sessions, id);
    if (!entry || entry.value !== previous || this.current(this.refreshLeases, id)?.value !== owner) return false;
    entry.value = value;
    return true;
  }
}
