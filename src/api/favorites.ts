
const URL = import.meta.env.VITE_URL;


type Props = {
    type: string | undefined;
    data: string | undefined;
}

export async function loadMovies({type, data}: Props){
    try{
        const res = await fetch(`${URL}/api/${type}/${data}`,
            {credentials: "include",})
        const dataRes = await res.json();

        if (!res.ok) await dataRes.error

        return dataRes.results
    }catch(err){
        console.log(err);
    }
}

export async function getAllFavoriteMovies(){
    try{
        const res = await fetch(`${URL}/api/favorites`,{
            credentials: "include",
        })

        const dataRes = await res.json();

        if(res.ok){
            return (dataRes.movies ?? [])
        }else{
            console.log(dataRes.error)
        }
    }catch{
        console.log();
    }
}

export async function addFavorite(type: string, id: string) {
    const res = await fetch(`${URL}/api/favorite`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
    });
    return res.ok;
}

export async function removeFavorite(type: string, id: string) {
    const res = await fetch(`${URL}/api/favorite/${type}/${id}`, {
        method: "DELETE",
        credentials: "include",
    });
    return res.ok;
}