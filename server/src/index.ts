import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import movies from './routes/movies';
import auth from "./routes/auth";
import initDB from "./db";
import cookieParser from "cookie-parser";
import Redis from "ioredis"

const redis = new Redis
const PORT = process.env.PORT || 3001;
const app = express();


app.set('trust proxy', 1);

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'https://movie-finder-one-zeta.vercel.app', 'https://movie-finder.artemlerner.biz.ua'],
    credentials: true,
}));
app.use(cookieParser())
app.use(express.json());


app.get("/api/health", async (_req, res) => {
    try {
        await redis.ping();
        res.json({ status: "OK", redis: "up" });
    } catch {
        res.status(503).json({ status: "DEGRADED", redis: "down" });
    }
});



app.use('/api', movies);
app.use('/auth', auth);


initDB().then(() => {
    app.listen(PORT, ()=>{
        console.log('Server started on port 3001');
    });
})

