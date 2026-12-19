import TrendingSection from "../../components/TrendingSection/TrendingSection.tsx";
import AllMovies from "../../components/AllMovies/AllMovies.tsx";
import Filters from "../../components/Filters/Filters.tsx";
import {useState} from "react";
import Loading from "../../components/Loading/Loading.tsx";

export default function HomePage() {
    const [filter, setFilter] = useState<string>()
    const [loading, setLoading] = useState(false);



    if (filter !== 'All Genres'){
        return (
            <div>
                <Filters filterGenres={setFilter}/>
                {
                    loading ? <Loading/>
                        :
                        <div className='movie-cart'>
                            {/*{filter.map(movie =>*/}
                            {/*    <MovieCart key={movie.id} data={movie}/>*/}
                            {/*)}*/}
                            filter
                        </div>
                }
            </div>
        )
    }else{
        return (
            <div>
                <Filters filterGenres={setFilter}/>

                <TrendingSection  mediaType='movie'/>
                <TrendingSection  mediaType='tv'/>
                <AllMovies mediaType='movie'/>
                <AllMovies mediaType='tv'/>
            </div>
        )
    }
}