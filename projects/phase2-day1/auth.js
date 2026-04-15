
> function login(username, password) {
    if (username === "admin" && password === "secret") {
        return { success: true, token: "abc123" }
    }
    return { success: false }
}

function logout() {
    return { success: true }
}
 function validationToken(token) {
return token === 'abc123' ; }
