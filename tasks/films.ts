const GENRE = [ 'comedy', 'drama', 'action', 'horror', 'sci-fi' ] as const
type Genre = typeof GENRE[number]

interface Movie {
    id: number,
    title: string,
    year: number,
    rating: number,
    genre: Genre,
    description?: string,
    director?: string
}

type SortBy = 'year' | 'rating' | 'title'

type MovieCard = Pick<Movie, 'id' | 'title' | 'year' | 'rating'>
type MovieFull = Readonly<Movie>

const filterByGenre = ( movies: Movie[], genre: Genre ): Movie[] => {
    return movies.filter( movie => movie.genre === genre )
}

const sortMovies = ( movies: Movie[], by: SortBy ): Movie[] => {
    return [ ...movies ].sort((a, b) => {
        if ( by === 'title') {
            return a.title.localeCompare(b.title)
        }

        return a[by] - b[by]
    })
}

const toCard = (movie: Movie): MovieCard => {
    return {
        id: movie.id,
        title: movie.title,
        year: movie.year,
        rating: movie.rating
    }
}

const GENRE_EMOJI: Record<Genre, string> = {
    comedy: '😂',
    drama: '🎭',
    action: '💥',
    horror: '👻',
    'sci-fi': '🚀'
}

export {
    GENRE,
    GENRE_EMOJI,
    filterByGenre,
    sortMovies,
    toCard
}

export type {
    Genre,
    Movie,
    SortBy,
    MovieCard,
    MovieFull
}