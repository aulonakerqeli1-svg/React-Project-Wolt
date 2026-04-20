export function isEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
}

export function matchPasswords(password, passwordConfirmation) {
    return password === passwordConfirmation
}