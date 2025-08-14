import { NavLink } from 'react-router-dom';
import './styles.css';


export const Header = () => {
    const navlinks = [
        { name: 'Home', page: '/home' },
        { name: 'About', page: '/about' },
        { name: 'Movies', page: '/movies' },
        { name: 'Conatct', page: '/contact' },
        { name: 'Post', page: '/post' },
        { name: 'Accordion', page: '/accord' },
    ]

    return (
        <nav className="navbar" >
            <div className="navbar-container">
                <NavLink to="/" className="navbar-brand">React Nav demo</NavLink>
                <ul className="nav-links">
                    {navlinks.map((nav) => (
                        <li key={nav.name}
                            className="nav-link">
                            <NavLink to={nav.page}
                                // by default it give active class
                                // but if we isActive property of react-router-dom it goes away
                                // className={({ isActive }) => isActive ? "nav-link " : "nav-link"}
                                // className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                                // so we can use our own class using isActive
                                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
                            // we use inline with isActive
                            // style={({ isActive }) => {
                            //     return { color: isActive ? "red" : "yellow" }
                            // }}

                            >{nav.name}</NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav >
    )
}

