import {cached} from "../cache";

const BASE: string = 'https://api.themoviedb.org/3/';
const TMDB_TOKENT = process.env.VITE_TMDB_TOKENT;

export type timeWindow = 'day' | 'week';
export type MediaType = 'movie' | 'tv';

export type MovieCartType = {
    id: number;
    title?: string;
    name?: string;
    poster_path: string;
    media_type?: "movie" | "tv";
}

export async function Movie(mediaType: MediaType, timeWindow: timeWindow) {
    return cached({key: `tmdb:trending:${mediaType}:${timeWindow}`, ttl: 600, intervalMs: 90_000, fetcher: async ()=>{
        try{
            const response = await fetch(
                `${BASE}trending/${mediaType}/${timeWindow}?language=en-US`, {
                    headers: { Authorization: `Bearer ${TMDB_TOKENT}` },
                });
            const data = await response.json();
            console.log(data);
            return data.results;
        }catch (error){
            console.error(error);
        }
    }})
}



export async function SearchMovies(query: string) {
    return cached({key:`tmdb:search:multi?query=${encodeURIComponent(query)}`,ttl: 600, fetcher: async ()=>{
        try {
            const res = await fetch(
                `${BASE}search/multi?query=${encodeURIComponent(query)}`, {
                    headers: {Authorization: `Bearer ${TMDB_TOKENT}`},
                });

            const data = await res.json();
            return data.results;
        } catch{
            console.log('Error fetching search results');
        }
    }})
}

export async function FindByID(movieId: string, type :MediaType) {
    return cached({key:`tmdb:${type}:${movieId}`, ttl:86400, fetcher: async ()=> {
        try {
            const response = await fetch(
                `${BASE}${type}/${movieId}?language=en-US`, {
                    headers: {Authorization: `Bearer ${TMDB_TOKENT}`},
                });
            const data = await response.json();

            if(response.ok){
                data.media_type = type;
                return data;
            }
        } catch {
            console.error('MovieDetails error');
        }
    }})
}

export async function getAllMovies(mediaType :MediaType) {
    return cached({key:`tmdb:all:${mediaType}`, ttl:3600, fetcher: async ()=> {
        try {
            const response = await fetch(
                `${BASE}discover/${mediaType}`, {
                    headers: {Authorization: `Bearer ${TMDB_TOKENT}`},
                });

            const data = await response.json();

            return data.results.map((item: MovieCartType) => ({
                ...item,
                media_type: mediaType,
            }));
        } catch (error) {
            console.error(error);
        }
    }})
}


export async function getGenre(mediaType: MediaType){
    try{
        const response = await fetch(
            `${BASE}genre/${mediaType}/list`, {
                headers: { Authorization: `Bearer ${TMDB_TOKENT}` },
            });

        const data: object = await response.json();
        return data;
    }catch (error){
        console.error(error);
    }
}