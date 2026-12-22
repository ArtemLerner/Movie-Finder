import MovieCart from "../MovieCart/MovieCart.tsx";
import {useMedia} from "../../hooks/useMedia.ts";
import Loading from "../Loading/Loading.tsx";
import type {MovieCartType, MediaType} from "../../share/types/MovieCart.ts";

type Props = {
    id: number,
    mediaType: MediaType
}

export default function RenderFilterContent({id, mediaType}: Props){
    const { data: movies = [], isLoading } = useMedia(mediaType)
    const filterContent: MovieCartType[] =
        movies.filter(m => m.genre_ids?.includes(id))

    return (
        <>
            {
                isLoading ? <Loading/>
                    :
                    <div className='movie-cart'>
                        {filterContent.map(movie =>
                            <MovieCart key={movie.id} data={movie}/>
                        )}
                    </div>
            }
        </>
    )
}