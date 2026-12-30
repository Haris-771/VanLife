const AUTH_EVENT = "authchange"
const AUTH_KEY = "loggedin"

export function setLoggedIn(value) {
    if (value) {
        localStorage.setItem(AUTH_KEY, "true")
    } else {
        localStorage.removeItem(AUTH_KEY)
    }
    window.dispatchEvent(new Event(AUTH_EVENT))
}

export function getLoggedIn() {
    return localStorage.getItem(AUTH_KEY) === "true"
}

export function subscribeAuth(callback) {
    window.addEventListener(AUTH_EVENT, callback)
    window.addEventListener("storage", callback)
    return () => {
        window.removeEventListener(AUTH_EVENT, callback)
        window.removeEventListener("storage", callback)
    }
}