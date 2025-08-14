
import { NavLink } from 'react-router-dom'
import './moviesCard.css'

function MovieCard({ movie
}) {
    const imgurl = movie.Poster

    return (
        <li className='pokemon-card'
        >
            <figure>
                <img
                    src={imgurl}
                    alt={movie.Title}
                    className="pokemon-image"
                />
            </figure>
            <p className="pokemon-name"> {movie.Title} </p>

            <NavLink to={`/movies/${movie.imdbID}`}>

                <button > Watch
                </button>
            </NavLink>

             

            {/*<button onClick={() => onTaskDelete(task.id)}>
            </button> */}
        </li>
    )
}

export default MovieCard
