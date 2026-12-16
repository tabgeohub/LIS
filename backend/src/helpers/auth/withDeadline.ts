export async function withDeadline<T>(operation: () => Promise<T>, timeoutMs: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Authentication operation timed out")), timeoutMs);
      }),
      operation(),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
