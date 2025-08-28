import { Movie } from '@/data/movies';
import { StarRating } from './StarRating';
import { Calendar, Clock, User } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface MovieCardProps {
  movie: Movie;
  onRate: (movieId: number, rating: number) => void;
}

export const MovieCard = ({ movie, onRate }: MovieCardProps) => {
  const [userRating, setUserRating] = useState(movie.userRating || 0);

  const handleRate = (rating: number) => {
    setUserRating(rating);
    onRate(movie.id, rating);
  };

  return (
    <div className="movie-card p-4 rounded-xl group">
      <Link to={`/movie/${movie.id}`} className="block">
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3">
            <div className="rating-badge">
              {movie.rating}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>
      
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-foreground group-hover:text-cinema-gold transition-colors">
          {movie.title}
        </h3>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{movie.year}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{movie.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>{movie.director}</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-3">
          {movie.description}
        </p>
        
        <div className="flex items-center justify-between pt-2">
          <div className="px-3 py-1 bg-cinema-purple/20 text-cinema-purple rounded-full text-sm font-medium">
            {movie.genre}
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-muted-foreground">Your Rating</span>
            <StarRating
              rating={userRating}
              onRate={handleRate}
              size={16}
            />
          </div>
        </div>
      </div>
    </div>
  );
};