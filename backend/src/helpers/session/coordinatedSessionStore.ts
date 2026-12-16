import { randomUUID } from "node:crypto";
import type { Request } from "express";
import { Store, type SessionData } from "express-session";

export type StoredSession = SessionData & { lisAuthVersion?: string };
export const legacyAuthVersion = "legacy";

export interface SessionStorage {
  read(id: string): Promise<string | null>;
  write(id: string, expected: string, value: string, ttlMs: number): Promise<boolean>;
  touch(id: string, ttlMs: number): Promise<void>;
  remove(id: string): Promise<string | null>;
  acquireRefresh(id: string, owner: string, ttlMs: number): Promise<boolean>;
  releaseRefresh(id: string, owner: string): Promise<void>;
  replaceAuth(id: string, owner: string, previous: string, value: string): Promise<boolean>;
}

export function authVersion(value: StoredSession): string {
  return value.lisAuthVersion ?? legacyAuthVersion;
}

type SessionSnapshot = Pick<StoredSession, "auth" | "oidcProfile"> & { version: string };

export class CoordinatedSessionStore extends Store {
  private readonly snapshots = new WeakMap<SessionData, SessionSnapshot>();

  constructor(readonly storage: SessionStorage, private readonly maxAgeMs: number) {
    super();
  }

  private ttlMs(value: SessionData): number {
    const expires = value.cookie.expires;
    return expires ? Math.max(0, new Date(expires).getTime() - Date.now()) : this.maxAgeMs;
  }

  override createSession(req: Request, stored: StoredSession) {
    const version = authVersion(stored);
    delete stored.lisAuthVersion;
    const session = super.createSession(req, stored);
    this.snapshots.set(session, { version, auth: session.auth, oidcProfile: session.oidcProfile });
    return session;
  }

  async readSession(id: string): Promise<StoredSession | null> {
    const raw = await this.storage.read(id);
    return raw === null ? null : JSON.parse(raw);
  }

  override get(id: string, callback: (error: unknown, value?: SessionData | null) => void): void {
    void this.readSession(id).then(value => callback(null, value), callback);
  }

  override set(id: string, value: SessionData, callback: (error?: unknown) => void = () => {}): void {
    const snapshot = this.snapshots.get(value);
    const authChanged = !snapshot || snapshot.auth !== value.auth || snapshot.oidcProfile !== value.oidcProfile;
    const version = authChanged ? randomUUID() : snapshot.version;
    const stored: StoredSession = { ...value, lisAuthVersion: version };
    const ttlMs = this.ttlMs(value);
    if (ttlMs <= 0) { callback(); return; }
    void this.storage.write(id, snapshot?.version ?? "", JSON.stringify(stored), ttlMs).then(saved => {
      if (saved) this.snapshots.set(value, { version, auth: stored.auth, oidcProfile: stored.oidcProfile });
      // A response that raced with renewal, regeneration or logout cannot
      // restore an older session. Ignore its obsolete Express autosave.
      callback();
    }, callback);
  }

  override touch(id: string, value: SessionData, callback: (error?: unknown) => void = () => {}): void {
    void this.storage.touch(id, this.ttlMs(value)).then(() => callback(), callback);
  }

  override destroy(id: string, callback: (error?: unknown) => void = () => {}): void {
    void this.storage.remove(id).then(() => callback(), callback);
  }

  async takeSession(id: string): Promise<StoredSession | null> {
    const raw = await this.storage.remove(id);
    return raw === null ? null : JSON.parse(raw);
  }

  async commitAuth(id: string, owner: string, expected: string, auth: SessionData["auth"]): Promise<boolean> {
    // Retry only the local merge when another request saved session metadata.
    // Never exchange the refresh token again here.
    for (let attempt = 0; attempt < 3; attempt++) {
      const raw = await this.storage.read(id);
      if (raw === null) return false;
      const stored: StoredSession = JSON.parse(raw);
      if (authVersion(stored) !== expected) return false;
      stored.auth = auth;
      stored.lisAuthVersion = randomUUID();
      if (await this.storage.replaceAuth(id, owner, raw, JSON.stringify(stored))) return true;
    }
    return false;
  }
}
