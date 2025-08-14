
// console.log(import.meta)

const getMoviesByMovieId = async ({ params }) => {
    const { movieId } = params

    const url = `http://www.omdbapi.com/?i=${movieId}&apikey=${import.meta.env.VITE_API_KEY}`

    try {
        console.log(movieId)
        const response = await fetch(url)
        const movies = await response.json()
        return movies
    } catch (error) {
        console.log(error)
    }
}

export default getMoviesByMovieId