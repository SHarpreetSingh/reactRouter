import { NavLink, useNavigate, useRouteError } from "react-router-dom";

// Simple placeholder component for the About page
const Error = () => {
    const res = useRouteError()
    console.log(res)
    const navigate = useNavigate()

    if (!(res.status === 404)) {
        return <h1>
            The page you requested is not exits
        </h1>
    }

    const HandleFormSubmit = () => {
        navigate(-1)
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-4">Error Us</h1>
            <p className="text-lg text-gray-600">This page provides information Error </p>
            {/* <NavLink to="/">  
                <button>
                    Go back
                </button>
            </NavLink> */}


            <button onClick={HandleFormSubmit}>
                Go back
            </button>
        </div>
    );
};

export default Error