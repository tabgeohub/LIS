import { createClient, type RedisClientType } from "redis";

export async function connectRedisClient(
  url: string | undefined,
  requiredForSessions: boolean
): Promise<RedisClientType | null> {
  let connected = false;
  const client = createClient({
    url,
    ...(requiredForSessions ? {
      disableOfflineQueue: true,
      socket: {
        connectTimeout: 5_000,
        // Fail startup on the first connection failure. Reconnect after a
        // runtime loss, while requests fail instead of queuing behind Redis.
        reconnectStrategy: (retries: number) => connected ? Math.min(100 * 2 ** retries, 3_000) : false,
      },
    } : {}),
  });
  client.on("error", (error) => {
    console.error(
      JSON.stringify({
        type: "lis.redis",
        event: "client_error",
        message: error.message,
        ts: new Date().toISOString(),
      })
    );
  });

  try {
    await client.connect();
    connected = true;
    return client;
  } catch (error) {
    console.error(
      JSON.stringify({
        type: "lis.redis",
        event: "connect_failed",
        message: (error as Error)?.message,
        ts: new Date().toISOString(),
      })
    );
    return null;
  }
}

export function logRedisConnected(input: {
  sessions: boolean;
  rateLimit: boolean;
}) {
  console.warn(
    JSON.stringify({
      type: "lis.redis",
      event: "connected",
      sessions: input.sessions,
      rateLimit: input.rateLimit,
      ts: new Date().toISOString(),
    })
  );
}
