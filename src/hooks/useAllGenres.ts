import {useQuery} from "@tanstack/react-query";
import {AllMoviesGenres} from "../api/movie.ts"
type Genre = {
    id: number,
    name: string
}
type GenresResponse = {
    dataMovie: { genres: Genre[] }
    dataTv: { genres: Genre[] }
}
export function useAllGenres(){
    return useQuery({
        queryKey: ['Genres'],
        queryFn: AllMoviesGenres,
        select: (data: GenresResponse[] | undefined) => data ?? [],
    })
}