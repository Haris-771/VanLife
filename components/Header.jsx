import imageUrl from "../assets/images/avatar-icon.png"
import { FiLogOut } from "react-icons/fi";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { getLoggedIn, setLoggedIn, subscribeAuth } from "../auth";

export default function Header() {
    const navigate = useNavigate()
    const [isLoggedIn, setIsLoggedIn] = useState(getLoggedIn)

    useEffect(() => {
        return subscribeAuth(() => {
            setIsLoggedIn(getLoggedIn())
        })
    }, [])

    function handleLogOut(e) {
        e.preventDefault()
        setLoggedIn(false)
        navigate("/", { replace: true })
    }

    const activeStyles = {
        fontWeight: "bold",
        textDecoration: "underline",
        color: "#161616"
    }

    return (
        <header>
            <Link className="site-logo" to="/">#VanLife</Link>

            <nav>
                <NavLink
                    to="/about"
                    style={({ isActive }) => isActive ? activeStyles : null}
                >
                    About
                </NavLink>
                <NavLink
                    to="/vans"
                    style={({ isActive }) => isActive ? activeStyles : null}
                >
                    Vans
                </NavLink>
                {!isLoggedIn && <Link to="/login" className="login-link">
                    <img
                        src={imageUrl}
                        className="login-icon"
                        alt="login button"
                        aria-hidden="true"
                    />
                    Log In
                </Link>
                }
                {isLoggedIn &&
                    <>
                        <NavLink
                            to="/host"
                            style={({ isActive }) => isActive ? activeStyles : null}
                        >
                            Host
                        </NavLink>

                        <Link to="" className="logout" onClick={handleLogOut}>
                            <span className="logout-icon"><FiLogOut /></span>Log out
                        </Link>
                    </>
                }
            </nav>
        </header>
    )
}