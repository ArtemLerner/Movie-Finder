import TrendingSection from "../../components/TrendingSection/TrendingSection.tsx";
import AllMovies from "../../components/AllMovies/AllMovies.tsx";
import Filters from "../../components/Filters/Filters.tsx";
import {useState} from "react";
import RenderFilterContent from "../../components/RenderFilterContent/RenderFilterContent.tsx";
import type {MediaType} from "../../share/types/MovieCart.ts";

export default function HomePage() {
    const [genreId, setGenreId] = useState<number>(0)
    const [mediaType, setMediaType] = useState<MediaType>('movie')

        return (
            <div>
                <Filters genresId={setGenreId} mediaType={setMediaType}/>

                {genreId === 0 ? (
                    <>
                    <TrendingSection  mediaType='movie'/>
                    <TrendingSection  mediaType='tv'/>
                    <AllMovies mediaType='movie'/>
                    <AllMovies mediaType='tv'/>
                    </>
                ) :
                    <RenderFilterContent id={genreId} mediaType={mediaType}/>
                }
            </div>
        )

}
