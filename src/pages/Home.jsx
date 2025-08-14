import { NavLink, useLoaderData } from "react-router-dom";
import "../Component/UI/home.css"

// Simple placeholder component for the Home page
const Home = () => {
    // console.log("data",data)

    return (
        <section className="home-section">
            <div className="home-content">
                <div>
                    <h1 className="home-title">
                        Welcome to The Sweet Escape
                    </h1>
                    <p className="home-text">
                        Indulge in our exquisite selection of handcrafted pastries, aromatic coffees, and decadent desserts. We believe every day deserves a little bit of sweetness. Step in, relax, and let your taste buds take a journey.
                    </p>

                    <NavLink
                        to="/movies"
                        className="home-button"
                    >
                        Explore our Movie Recommendations
                    </NavLink>
                </div>
                {/* This is the new part for the images */}
                <div className="image-container">
                    <img
                        src="https://placehold.co/600x400/F4B4C1/FFFFFF?text=Sweet+Flowers"
                        alt="A bouquet of sweet flowers"
                        className="flower-img"
                    />
                </div>
                {/* End of new part */}
            </div>

            <div className="svg-divider">
                <svg viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path
                        d="M0 80C240 10 480 10 720 80C960 150 1200 150 1440 80V200H0V80Z"
                        fill="#F9A8D4"
                        fillOpacity="0.3"
                    />
                    <path
                        d="M0 120C240 50 480 50 720 120C960 190 1200 190 1440 120V200H0V120Z"
                        fill="#EC4899"
                        fillOpacity="0.2"
                    />
                    <path
                        d="M0 40C240 -30 480 -30 720 40C960 110 1200 110 1440 40V200H0V40Z"
                        fill="#FBCFE8"
                        fillOpacity="0.5"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Home