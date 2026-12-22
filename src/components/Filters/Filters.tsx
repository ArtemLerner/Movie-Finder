import {useState} from "react";
import {useAllGenres} from "../../hooks/useAllGenres.ts";
import Loading from "../Loading/Loading.tsx";
import type {MediaType} from "../../share/types/MovieCart.ts";


type Props = {
    genresId: (value: number) => void
    mediaType: (value: MediaType) => void
}
type Genre = {
    id: number,
    name: string
}
export default function Filters({genresId, mediaType}: Props){
    const [filterMovie, setFilterMovie] = useState<string>('All Genres Movie')
    const [filterTv, setFilterTv] = useState<string>('All Genres Tv')
    const { data: genres = [], isLoading} = useAllGenres()

    const movieGenre = genres.map(t => t.dataMovie.genres)
    const tvGenre = genres.map(t => t.dataTv.genres)

    const handleChangeMovie = (e: React.ChangeEvent<HTMLSelectElement>) =>{
        const value = String(e.target.value)

        if(value === 'All Genres Movie'){
            setFilterMovie('All Genres Movie')
            setFilterTv('All Genres Tv')
            genresId(0)
            return
        }
        setFilterTv('All Genres Tv')
        setFilterMovie(value)
        genresId(Number(value))

        mediaType('movie')
    }


    const handleChangeTv = (e: React.ChangeEvent<HTMLSelectElement>) =>{
        const value = String(e.target.value)

        if(value === 'All Genres Tv'){
            setFilterTv('All Genres Tv')
            setFilterMovie('All Genres Movie')
            genresId(0)
            return
        }
        setFilterMovie('All Genres Movie')
        setFilterTv(value)
        genresId(Number(value))

        mediaType('tv')
    }



    return(

        <div className={'filters'}>
            <select name="" value={filterMovie} onChange={handleChangeMovie}>
                <option value={'All Genres Movie'}>All Genres Movie</option>
                {
                    isLoading ?
                        <Loading/>
                        :
                        movieGenre.map((filter: Genre[]) => filter.map(t =>
                        <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
            </select>
            <select name="" value={filterTv} onChange={handleChangeTv}>
                <option value={'All Genres Tv'}>All Genres Tv</option>
                {
                    isLoading ?
                        <Loading/>
                        :
                        tvGenre.map((filter: Genre[]) => filter.map(t =>
                            <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
            </select>
        </div>

    )
}

