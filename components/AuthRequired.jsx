import { Outlet, Navigate, useLocation } from "react-router-dom"
import { getLoggedIn } from "../auth"

export default function AuthRequired() {
    const isLoggedIn = getLoggedIn()
    const location = useLocation()

    if (!isLoggedIn) {
        return (
            <Navigate
                to="/login"
                state={{
                    message: "You must log in first",
                    from: location.pathname
                }}
                replace
            />)
    }
    return <Outlet />
}