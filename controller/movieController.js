import { getMovies, getMovieById,createMovie } from "../service/movieService.js"
import { saveImages } from "../utils/saveImages.js"
export async function getMoviesController(req,res) {
    try{
        const {genre, year} = req.query

        const movies = await getMovies(genre, year)

        res.status(200).json(movies)

    }catch(err){
        res.status(500).json({
            message: 'Ошибка при получние фильмов'
        })
    }
}


export async function getMovieByIdController(req, res) {
    try {
        const id = req.params.id

        const movie = await getMovieById(id)

        if (!movie) {
            return res.status(404).json({
                message: "Фильм не найден"
            })
        }

        res.status(200).json(movie)

    } catch (error) {
        res.status(500).json({
            message: "Ошибка при получении фильма"
        })
    }
}



export async function createMovieController(req, res) {
    try {
        const { title, description, genre, year } = req.body || {}

        if (!title || !description || !genre || !year) {
            return res.status(400).json({
                message: "Заполните все поля"
            })
        }

        const userId = req.user.userId

        const files = req.files?.["images[]"]

        const images = await saveImages(files)

        const movie = await createMovie(
            title,
            description,
            images,
            genre,
            year,
            userId
        )

        res.status(201).json(movie)

    } catch (error) {
        if (
            error.message === "Недопустимый формат изображения" ||
            error.message === "Максимум 5 фотографий" ||
            error.name === "ValidationError"
        ) {
            return res.status(400).json({
                message: error.message
            })
        }

        console.log(error.message)

        res.status(500).json({
            message: "Ошибка при добавлении фильма"
        })
    }
}


