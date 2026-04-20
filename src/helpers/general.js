export function isActivePage(page) {
    const url = window.location.href
    const url_parts = url.split("/")

    return url_parts[url_parts.length - 1] === "categories"
}