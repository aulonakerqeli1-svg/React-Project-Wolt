export function embedVideo(url) {
    const id = url.split("v=")[1]?.split("&")[0]

    return `https://www.youtube.com/embed/${id}`
}