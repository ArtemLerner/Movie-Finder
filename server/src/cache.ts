import Redis from "ioredis";

export const redis = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379");

const timers = new Set<string>();

export async function cached<T>({
                                    key,
                                    ttl,
                                    intervalMs,
                                    fetcher,
                                }: {
    key: string;
    ttl: number;
    intervalMs?: number;
    fetcher: () => Promise<T>;
}): Promise<T | number> {

    try{
        if (intervalMs && !timers.has(key)) {
            timers.add(key);
            setInterval(async () => {
                try {
                    const fresh = await fetcher();
                    if (fresh != null) {
                        await redis.set(key, JSON.stringify(fresh), "EX", ttl);
                    }
                } catch {}
            }, intervalMs).unref?.();
        }

        const hit = await redis.get(key);
        if (hit) return JSON.parse(hit) as T;

        const data = await fetcher();
        if (data != null) {
            await redis.set(key, JSON.stringify(data), "EX", ttl);
        }
        return data;
    }catch {
        return 500
    }

}