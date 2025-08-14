import { useLoaderData } from "react-router-dom"
import MovieCard from "../Component/UI/MovieCard"
import './movies.css'

const Movies = () => {
    const movisdata = useLoaderData()
    // console.log("data", movisdata)

    return (
        <>
            <section className="container">
                <div>
                    <ul className="cards">
                        {movisdata &&
                            movisdata.Search.map((movie) => {
                                return (
                                    <MovieCard key={movie.imdbID} movie={movie} />
                                )
                            })
                        }
                    </ul>
                </div>

            </section>



        </>
    )
}

export default Movies