import { Outlet } from "react-router";
import Navigation from "./Navigation";

function Layout(){
    return(
        <>
            <Navigation/>
            <main>
                <Outlet/>
            </main>

            <footer>
                &copy; Fusser
            </footer>
        </>
    )
}

export default Layout;