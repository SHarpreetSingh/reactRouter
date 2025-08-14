import './Navbar-m.module.css';


export const Navbar = () => {


    return (
        <header className='nav-head'>
            <div className='nav-container'>
                <div className='grid navbar-grid'>
                    <div className='logo'>
                        <h1>Cafe</h1>
                    </div>

                    <nav className="navbar" >
                        <ul>
                            <li>
                                <a href="#">Home</a>
                            </li>

                            <li>
                                <a href="#">About</a>
                            </li>
                        </ul>
                    </nav >
                </div>
            </div>
        </header>
    )
}

