import type { RedisClientType } from "redis";
import { legacyAuthVersion, type SessionStorage } from "./coordinatedSessionStore";

const writeSession = `
local current = redis.call('GET', KEYS[1])
local version = ''
if current then version = cjson.decode(current).lisAuthVersion or ARGV[4] end
if version ~= ARGV[1] then return 0 end
redis.call('SET', KEYS[1], ARGV[2], 'PX', ARGV[3])
return 1
`;

const takeSession = `
local value = redis.call('GET', KEYS[1])
if value then redis.call('DEL', KEYS[1]) end
return value
`;

const releaseRefresh = `
if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) end
return 0
`;

const replaceAuth = `
if redis.call('GET', KEYS[2]) ~= ARGV[1] then return 0 end
if redis.call('GET', KEYS[1]) ~= ARGV[2] then return 0 end
local ttl = redis.call('PTTL', KEYS[1])
if ttl < 1 then return 0 end
redis.call('SET', KEYS[1], ARGV[3], 'PX', ttl)
return 1
`;

export class RedisSessionStorage implements SessionStorage {
  constructor(private readonly client: RedisClientType, private readonly prefix = "lis:sess:") {}

  private sessionKey(id: string): string { return this.prefix + id; }
  private leaseKey(id: string): string { return this.prefix + "refresh:" + id; }

  read(id: string): Promise<string | null> {
    return this.client.get(this.sessionKey(id));
  }

  async write(id: string, expected: string, value: string, ttlMs: number): Promise<boolean> {
    return await this.client.eval(writeSession, {
      keys: [this.sessionKey(id)], arguments: [expected, value, String(ttlMs), legacyAuthVersion],
    }) === 1;
  }

  async touch(id: string, ttlMs: number): Promise<void> {
    await this.client.pExpire(this.sessionKey(id), ttlMs);
  }

  async remove(id: string): Promise<string | null> {
    const result = await this.client.eval(takeSession, { keys: [this.sessionKey(id)], arguments: [] });
    if (result !== null && typeof result !== "string") throw new Error("Unexpected session store response");
    return result;
  }

  async acquireRefresh(id: string, owner: string, ttlMs: number): Promise<boolean> {
    return await this.client.set(this.leaseKey(id), owner, { NX: true, PX: ttlMs }) === "OK";
  }

  async releaseRefresh(id: string, owner: string): Promise<void> {
    await this.client.eval(releaseRefresh, { keys: [this.leaseKey(id)], arguments: [owner] });
  }

  async replaceAuth(id: string, owner: string, previous: string, value: string): Promise<boolean> {
    return await this.client.eval(replaceAuth, {
      keys: [this.sessionKey(id), this.leaseKey(id)], arguments: [owner, previous, value],
    }) === 1;
  }
}
