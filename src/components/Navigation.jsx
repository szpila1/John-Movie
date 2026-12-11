import { NavLink } from "react-router";

export default function Navigation(){
    return(
        <nav style={{ padding: '20px' }}>
            <NavLink to="/" style={{ marginRight: '10px' }} >Home</NavLink>
            <NavLink to="/movies" style={{ marginRight: '10px' }} >Movie List </NavLink>
            <NavLink to="/watchList" style={{ marginRight: '10px' }} >WatchList </NavLink>
            <NavLink to="/reviews" style={{ marginRight: '10px' }} >My Reviews </NavLink>
        </nav>
    )
}
