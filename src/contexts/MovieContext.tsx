import {createContext, useState, useContext, useEffect, type ReactNode} from 'react'
import type { Movie } from '../types/movie'

type MovieContextValue = {
    favorites: Movie[];
    addToFavorites: (movie: Movie) => void
    removeFromFavorites: (movieId: number) => void
    isFavorite: (movieId: number) => boolean
}

const MovieContext = createContext<MovieContextValue | undefined>(undefined)

export const useMovieContext = () => {
    const context = useContext(MovieContext);
  
    if (!context) {
      throw new Error("useMovieContext must be used within MovieProvider");
    }
  
    return context;
  };

export const MovieProvider = ({children}: { children: ReactNode }) => {
    const [favorites, setFavorites] = useState<Movie[]>(() => {
        const stored = localStorage.getItem("favorites");
        return stored ? JSON.parse(stored) : [];
      });

    useEffect(() => {
        const storedFavs = localStorage.getItem('favorites')
        if(storedFavs) setFavorites(JSON.parse(storedFavs))
    },[])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    },[favorites])

    const addToFavorites = (movie: Movie) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId: number) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }

    const isFavorite = (movieId: number) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}