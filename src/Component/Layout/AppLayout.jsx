import { Outlet, useNavigation } from "react-router-dom"
import { Header } from "./Header"
import Loader from "./Loader"

const AppLayout = () => {
    const navigation = useNavigation()
    // console.log(navigation)

    if (navigation.state === "loading") {
        return (
            <Loader />
            // <h1>Loading ...</h1>
        )
    }

    return (
        <>
            <div>
                <Header />
                <main style={{ marginTop: "107px" }}>
                    <Outlet />
                </main>
            </div>
        </>
    )
}

export default AppLayout
