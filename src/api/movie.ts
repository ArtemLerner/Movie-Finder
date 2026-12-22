
const TMDB_TOKENT = import.meta.env.TMDB_TOKENT;
const BASE_URL: string =  import.meta.env.VITE_URL + '/api/';

export type timeWindow = 'day' | 'week';
export type MediaType = 'movie' | 'tv';


export async function Movie(mediaType: MediaType, timeWindow: timeWindow){
    try{
        const response = await fetch(
            `${BASE_URL}trending/${mediaType}/${timeWindow}?language=en-US`, {
                headers: { Authorization: `Bearer ${TMDB_TOKENT}` },
            });
        const data = await response.json();

        return data.results;
    }catch (error){
        console.error(error);
    }
}

export async function AllMoviesApi(MediaType: MediaType){
        const response = await fetch(
            `${BASE_URL}all/${MediaType}`, {
                headers: { Authorization: `Bearer ${TMDB_TOKENT}` },
            });
        const data = await response.json();
        return data.results;
}

export async function getAllFavorites(){
        const res = await fetch(`${BASE_URL}favorites`,{
            credentials: "include",
        })
        const data = await res.json();
        if(res.ok)
            return data.movies

}

export async function SearchMovies(query: string){

    const res = await fetch(
        `${BASE_URL}search?q=${encodeURIComponent(query)}`

        , {
            headers: { Authorization: `Bearer ${TMDB_TOKENT}` },
        });

    if (!res.ok) throw new Error("Search failed");
    const data = await res.json();
    return data.results;

}
type Genre = {
    id: number,
    name: string
}
type GenresResponse = {
    dataMovie: { genres: Genre[] }
    dataTv: { genres: Genre[] }
}
export async function AllMoviesGenres(){
    try{
        const response = await fetch(
            `${BASE_URL}genres`, {
                headers: { Authorization: `Bearer ${TMDB_TOKENT}` },
            });
        const data: GenresResponse = await response.json();
        return new Array(data);
    } catch (error){
        console.error(error)
    }
}
