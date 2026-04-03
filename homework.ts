import { filterByGenre, sortMovies, toCard, GENRE_EMOJI, type Movie, type MovieFull } from "./tasks/films"
import { renderNotification, isErrorNotification, getUnread, type SuccessNotification, type WarningNotification, type ErrorNotification, type NotificationPreview, type NotificationWithoutMeta, type TrackedNotification } from "./tasks/notify"
import { getTodos, handleResult, apiRequest, PRIORITY_COLORS, type User, type TodoCreate, type TodoId, type ReadonlyTodo } from "./tasks/api"
import DomShot from "./tasks/DomShot"

// Films

const movies: Movie[] = [
    { id: 1, title: 'Inception', year: 2010, rating: 8.8, genre: 'sci-fi' },
    { id: 2, title: 'Titanic', year: 1997, rating: 7.9, genre: 'drama' },
    { id: 3, title: 'The Mask', year: 1994, rating: 7, genre: 'comedy' }
]

const comedyMovies = filterByGenre(movies, 'comedy')
const sortedMovies = sortMovies(movies, 'rating')
const movieCard = toCard(movies[0])
const emoji = GENRE_EMOJI[movies[0].genre]

const readonlyMovie: MovieFull = {
    id: 10,
    title: 'Interstellar',
    year: 2014,
    rating: 8.7,
    genre: 'sci-fi'
}

console.log(comedyMovies)
console.log(sortedMovies)
console.log(movieCard)
console.log(emoji)
console.log(readonlyMovie)


// Notify

const successNotification: SuccessNotification = {
    type: 'success',
    message: 'Saved',
    duration: 3000
}

const errorNotification: ErrorNotification = {
    type: 'error',
    message: 'Server error',
    retry: true,
    errorCode: '500'
}

const warningNotification: WarningNotification = {
    type: 'warning',
    message: 'Check input'
}

const preview: NotificationPreview = {
    type: 'success',
    message: 'Short'
}

const withoutMeta: NotificationWithoutMeta = {
    type: 'error',
    message: 'Retry',
    retry: false
}

const tracked: TrackedNotification[] = [
    {
        id: '1',
        type: 'success',
        message: 'Saved',
        duration: 2000,
        createdAt: new Date()
    },
    {
        id: '2',
        type: 'error',
        message: 'Failed',
        retry: true,
        errorCode: '500',
        createdAt: new Date(),
        readAt: new Date()
    }
]

renderNotification(successNotification)
renderNotification(warningNotification)
renderNotification(errorNotification)
isErrorNotification(errorNotification)
getUnread(tracked)

console.log(preview)
console.log(withoutMeta)

// API

const todos = getTodos()
const todo = getTodos(1 as TodoId)
const users = apiRequest<User[]>('/users')

const newTodo: TodoCreate = {
    title: 'Learn TS',
    completed: false,
    priority: 'high'
}

const readonlyTodo: ReadonlyTodo = {
    id: 1 as TodoId,
    title: 'Read docs',
    completed: false,
    priority: 'medium',
    createdAt: new Date()
}

console.log(handleResult(todos))
console.log(handleResult(todo))
console.log(handleResult(users))
console.log(PRIORITY_COLORS[newTodo.priority])
console.log(readonlyTodo)

// DomShot

const element = document.createElement('div')

const domShotExample = async (): Promise<void> => {
    const image = await DomShot.capture(element, { format: 'png' })
    
    await DomShot.download(element, "screenshot", {
        format: 'jpeg',
        quality: 0.5
    })

    const formats = await DomShot.getSupportedFormates()

    console.log(image)
    console.log(formats)
    console.log(DomShot.version)

}

domShotExample()