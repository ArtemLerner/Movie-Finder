import Redis from "ioredis";


export const redis = new Redis(
    process.env.REDIS_URL ?? "redis://localhost:6379",
    {
        enableOfflineQueue: false,
        maxRetriesPerRequest: 1,
        connectTimeout: 2000,
        retryStrategy: (n) => Math.min(n * 500, 5000),
    }
)

setInterval(async () => {
    try {
        await redis.ping();
    } catch{
        console.error("Ping failed:");
    }
}, 4 * 60 * 1000);

redis.on("error", (e)=> console.error('Redis:', e.message))


export async function cached<T>(
    key: string,
    ttl: number,
    fetcher: () => Promise<T>
): Promise<T>{
    try{
        const res = await redis.get(key)
        if (res) return JSON.parse(res) as T
    }catch{}

    const data = await fetcher();

    if(data != null){
        await redis.set(key, JSON.stringify(data), 'EX', ttl).catch()
    }
    return data
}
