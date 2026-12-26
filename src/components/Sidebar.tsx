import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <h2>POS SYSTEM</h2>
            <nav>
                <NavLink to="/" end>Dashboard</NavLink>
                <NavLink to="/customer">Customer</NavLink>
            </nav>
        </aside>
    )
}

export default Sidebar;