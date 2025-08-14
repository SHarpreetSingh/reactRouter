import { useLoaderData } from "react-router-dom"

const MoviesDetails = () => {

    const movisDetails = useLoaderData()
    console.log(movisDetails)

    return (
        
        <li className="pokemon-card">
            <figure>
                <img
                    src={movisDetails.Poster}
                    alt={movisDetails.name}
                    className="pokemon-image"
                />
            </figure>
            <h1 className="pokemon-name">{movisDetails.Title}</h1>
            {/* <p >
                Plot:
                {movisDetails.Plot}
            </p>
            <p>
                <span>
                    Year:
                </span>{movisDetails.Year}
            </p> */}

            <div >
                <div >
                    <h5>New Episodes</h5>
                    <h2>The Easy <span>Reach</span></h2>
                    <div >
                        <ul>
                            <li ><span>Pg 18</span><span>hd</span></li>
                            <li className="category"><a href="/#">Romance,</a><a href="/#">Drama</a></li>
                            <li className="release-time"><span><i className="far fa-calendar-alt"></i> 2021</span><span><i
                                        className="far fa-clock"></i> 128 min</span></li>
                        </ul>
                    </div>
                    <p>Lorem ipsum dolor sit amet, consecetur adipiscing elseddo eiusmod tempor.There are many
                        variations of passages of lorem Ipsum available, but the majority have suffered alteration in
                        some injected humour.</p>
                    <div className="movie-details-prime">
                        <ul>
                            <li className="share"><a href="/#"><i className="fas fa-share-alt"></i> Share</a></li>
                            <li className="streaming">
                                <h6>Prime Video</h6><span>Streaming Channels</span>
                            </li>
                            <li className="watch"><a href="https://www.youtube.com/watch?v=R2gbPxeNk2E"
                                    className="btn popup-video"><i className="fas fa-play"></i> Watch Now</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </li>
    )
}

export default MoviesDetails