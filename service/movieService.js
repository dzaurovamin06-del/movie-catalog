import Movie from "../model/movieModel.js"

export async function getMovies(genre, year) {
    const filter = {}

    if (genre) {
        filter.genre = genre
    }

    if (year) {
        filter.year = year
    }

    const movies = await Movie.find(filter)

    return movies
}

export async function getMovieById(id) {
    const movie = await Movie.findById(id)

    return movie
}


export async function createMovie(title, description, images, genre, year, userId) {
    const movie = await Movie.create({
        title,
        description,
        images,
        genre,
        year,
        userId
    })

    return movie
}




