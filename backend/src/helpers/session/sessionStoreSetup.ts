import session from "express-session";
import { CoordinatedSessionStore } from "./coordinatedSessionStore";
import { MemorySessionStorage } from "./memorySessionStorage";
import { RedisSessionStorage } from "./redisSessionStorage";
import {
  getRedisClient,
  shouldUseRedisForSessions,
} from "../redis/getRedisClient";

export function buildBaseSessionOptions(input: {
  isHttps: boolean;
  sessionCookieMaxAge: number;
}): session.SessionOptions {
  return {
    name: "lis.sid",
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    rolling: process.env.SESSION_ROLLING !== "false",
    cookie: {
      httpOnly: true,
      sameSite: input.isHttps ? "none" : "lax",
      secure: input.isHttps,
      maxAge: input.sessionCookieMaxAge,
    },
  };
}

async function attachRedisSessionStore(
  options: session.SessionOptions,
  sessionCookieMaxAge: number
): Promise<boolean> {
  const redisClient = await getRedisClient();
  if (!redisClient) return false;

  const ttlSec = Math.ceil(sessionCookieMaxAge / 1000);
  options.store = new CoordinatedSessionStore(new RedisSessionStorage(redisClient), sessionCookieMaxAge);
  console.warn(
    JSON.stringify({
      type: "lis.session",
      event: "store.redis",
      prefix: "lis:sess:",
      ttlSec,
      ts: new Date().toISOString(),
    })
  );
  return true;
}

export async function attachSessionStore(
  options: session.SessionOptions,
  sessionCookieMaxAge: number
): Promise<void> {
  if (!shouldUseRedisForSessions()) {
    options.store = new CoordinatedSessionStore(new MemorySessionStorage(), sessionCookieMaxAge);
    console.warn(JSON.stringify({ type: "lis.session", event: "store.memory" }));
    return;
  }

  if (!process.env.REDIS_URL?.trim()) {
    throw new Error("SESSION_STORE=redis requires REDIS_URL");
  }
  if (!(await attachRedisSessionStore(options, sessionCookieMaxAge))) {
    throw new Error("SESSION_STORE=redis requires an available Redis session store");
  }
}
