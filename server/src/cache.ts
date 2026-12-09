import Redis from "ioredis";

type RefreshTask<T> = {
    key: string;
    ttl: number;
    intervalMs: number;
    fetcher: () => Promise<T>;
};

export const redis = new Redis(
    process.env.REDIS_URL ?? "redis://localhost:6379",
    {
        enableOfflineQueue: false,
        maxRetriesPerRequest: 1,
        connectTimeout: 2000,
        retryStrategy: (n) => Math.min(n * 500, 5000),
    }
)

redis.on("error", (e)=> console.error('Redis:', e.message))
const jobs = new Map<string, NodeJS.Timeout>();

export async function cached<T>({key, ttl, intervalMs, fetcher}: RefreshTask<T>){

    if(jobs.has(key)) throw new Error

    const run = async ()=>{
        try{
            const data = await fetcher();
            if(data != null){
                await redis.set(key, JSON.stringify(data), 'EX', ttl).catch()
            }
        }catch{
            console.warn("cache read failed:");
        }
    }
    void run()

    const timer = setInterval(run, intervalMs)

    timer.unref?.();
    jobs.set(key, timer);
}
