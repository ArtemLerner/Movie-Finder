import {useState} from "react";


type Props = {
    filterGenres: (value: string) => void
}

export default function Filters({filterGenres}: Props){
    const [genres, setGenres] = useState<string>()

    const filters = ['22222', '123']
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) =>{
        setGenres(e.target.value)
        filterGenres(e.target.value)
    }

    return(
        <div>
            <select name="" id="" value={genres}  onChange={handleChange}>
                <option value='All Genres'>All genres</option>

                {filters.map(filter =>
                    <option value={filter}>{filter}</option>
                )}
            </select>
        </div>
    )
}

