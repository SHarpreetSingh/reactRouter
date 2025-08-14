// console.log(import.meta)

const getMovies = async () => {
    const url = `http://www.omdbapi.com/?i=tt3896198&apikey=${import.meta.env.VITE_API_KEY}&s=titanic&page=1`

    try {

        const response = await fetch(url)
        // console.debug(await response.json())
        // console.debug(response)
        const movies = await response.json()
        return movies

    } catch (error) {
        console.log(error)
    }
}

export default getMovies