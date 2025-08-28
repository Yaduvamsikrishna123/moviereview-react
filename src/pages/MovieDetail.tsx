import { useParams, Link } from 'react-router-dom';
import { movies } from '@/data/movies';
import { StarRating } from '@/components/StarRating';
import { Header } from '@/components/Header';
import { ArrowLeft, Calendar, Clock, User, Globe, MapPin, DollarSign, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const MovieDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const movie = movies.find(m => m.id === Number(id));
  const [userRating, setUserRating] = useState(0);

  if (!movie) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Movie Not Found</h1>
            <Link to="/" className="text-cinema-gold hover:text-cinema-gold/80 transition-colors">
              Return to Home
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const handleRate = (rating: number) => {
    setUserRating(rating);
    toast({
      title: "Rating Saved!",
      description: `You rated "${movie.title}" ${rating} star${rating !== 1 ? 's' : ''}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-cinema-gold hover:text-cinema-gold/80 transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
          Back to Movies
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Movie Poster */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-auto object-cover shadow-2xl"
                />
                <div className="absolute top-4 right-4">
                  <div className="rating-badge text-lg px-3 py-2">
                    {movie.rating}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-6 bg-cinema-surface rounded-xl border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-4">Rate This Movie</h3>
                <div className="flex flex-col items-center gap-3">
                  <StarRating
                    rating={userRating}
                    onRate={handleRate}
                    size={24}
                  />
                  <span className="text-sm text-muted-foreground">
                    {userRating > 0 ? `You rated: ${userRating}/5` : 'Click to rate'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Movie Details */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {movie.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="px-4 py-2 bg-cinema-purple/20 text-cinema-purple rounded-full font-medium">
                  {movie.genre}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar size={16} />
                  <span>{movie.year}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock size={16} />
                  <span>{movie.duration}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <User size={16} />
                  <span>{movie.director}</span>
                </div>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {movie.description}
              </p>
            </div>

            {/* Synopsis */}
            <div className="bg-cinema-surface p-6 rounded-xl border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">Synopsis</h2>
              <p className="text-muted-foreground leading-relaxed">
                {movie.synopsis}
              </p>
            </div>

            {/* Cast */}
            <div className="bg-cinema-surface p-6 rounded-xl border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">Cast</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {movie.cast.map((actor, index) => (
                  <div
                    key={index}
                    className="p-3 bg-background rounded-lg border border-border hover:border-cinema-gold/50 transition-colors"
                  >
                    <span className="text-foreground font-medium">{actor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Production Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-cinema-surface p-6 rounded-xl border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4">Box Office</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <DollarSign size={18} className="text-cinema-gold" />
                    <div>
                      <p className="text-sm text-muted-foreground">Budget</p>
                      <p className="font-semibold text-foreground">{movie.budget}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <TrendingUp size={18} className="text-cinema-gold" />
                    <div>
                      <p className="text-sm text-muted-foreground">Box Office</p>
                      <p className="font-semibold text-foreground">{movie.boxOffice}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-cinema-surface p-6 rounded-xl border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4">Production Info</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-cinema-gold" />
                    <div>
                      <p className="text-sm text-muted-foreground">Language</p>
                      <p className="font-semibold text-foreground">{movie.language}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-cinema-gold" />
                    <div>
                      <p className="text-sm text-muted-foreground">Country</p>
                      <p className="font-semibold text-foreground">{movie.country}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Crew */}
            <div className="bg-cinema-surface p-6 rounded-xl border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">Crew</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Writers</h4>
                  <div className="space-y-1">
                    {movie.writers.map((writer, index) => (
                      <p key={index} className="text-muted-foreground">{writer}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Producers</h4>
                  <div className="space-y-1">
                    {movie.producers.map((producer, index) => (
                      <p key={index} className="text-muted-foreground">{producer}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Cinematographer</h4>
                  <p className="text-muted-foreground">{movie.cinematographer}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Music Composer</h4>
                  <p className="text-muted-foreground">{movie.musicComposer}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MovieDetail;