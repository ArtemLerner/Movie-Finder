import {useState, useEffect} from "react";
import {isMediaType, type MovieDetailsType} from "../../share/types/MovieCart.ts";
import '../MovieDetails/profile-module.css'
import Loading from "../Loading/Loading.tsx";
import {useAuth} from "../../context/AuthContext.tsx";
import {addFavorite, removeFavorite , getAllFavoriteMovies, loadMovies} from "../../api/favorites.ts"
import {useQueryClient} from "@tanstack/react-query";

type Props = {
    type: string | undefined;
    data: string | undefined;
}

export default function MovieDetails({type, data}: Props){
    const [favorites, setFavorites] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [movie, setMovie] = useState<MovieDetailsType | null>(null);
    const {user} = useAuth();

    const queryClient = useQueryClient();


    useEffect(() => {
        const allMovies = async () => {
           const res = await loadMovies({type, data})
               .finally(() => setLoading(false))
            setMovie(res)
        }
        void allMovies()
    }, [type, data, user])

    useEffect(()=>{
        if(!user) return;

        const favMovies = async () => {
            const res = await getAllFavoriteMovies().finally(()=>setLoading(false))
            setFavorites(res)
        }

        void favMovies()
    },[user])

    const isFavorite = isMediaType(type) && favorites?.some(
            m => String(m.id) === data && m.media_type === type
    );



    if (loading) return <Loading/>
    if (!movie) return null;



    async function handleAddFavorite(){
        if(!user) return

        try {
            if(typeof type === "string" && typeof data === "string" ){
            await addFavorite(type, data)
        }

            setFavorites(prev => [...(prev ?? []), { id: data, media_type: type }]);
            await queryClient.resetQueries({queryKey: ['Favorites']});

        }catch(err){
            console.log(err);
        }
    }

    async function handleRemoveFavorite(){
        if(!user) return

        try {
            if(typeof type === "string" && typeof data === "string" ){
                await removeFavorite(type, data);
            }
            setFavorites(prev =>
                prev.filter(m => !(String(m.id) === data && m.media_type === type))
            );
            await queryClient.resetQueries({queryKey: ['Favorites']});

        }catch(err){
            console.log(err);
        }
    }



    return (
        <div className="movie">
            <div
                className="movie__backdrop"
                style={{ backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})` }}
            />

            <div className="movie__content">
                <img
                    className="movie__poster"
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title ?? movie.name}
                />

                <div className="movie__info">
                    <h1 className="movie__title">{movie.title ?? movie.name}</h1>
                    <p className="movie__tagline">{movie.tagline}</p>

                    <div className="movie__meta">
                        <span className="movie__rating">{movie.vote_average?.toFixed(1)}</span>
                        <span>{(movie.release_date ?? movie.first_air_date)?.slice(0, 4)}</span>
                        <span>{movie.runtime} мин</span>
                    </div>

                    <ul className="movie__genres">
                        {movie.genres?.map((g) => (
                            <li key={g.id}>{g.name}</li>
                        ))}
                    </ul>

                    <p className="movie__overview">{movie.overview}</p>

                    <div className="movie__actions">
                        <button className="movie__btn movie__btn--primary">Watch now</button>

                        <button
                            className={isFavorite ? "movie__btn__del" : "movie__btn"}
                            onClick={isFavorite ? handleRemoveFavorite : handleAddFavorite}
                        >
                            {isFavorite ? 'Removed form favorites' : 'Add in favorites'}
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}