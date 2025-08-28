import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { SearchBar } from '@/components/SearchBar';
import { GenreFilter } from '@/components/GenreFilter';
import { MovieCard } from '@/components/MovieCard';
import { movies } from '@/data/movies';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [userRatings, setUserRatings] = useState<Record<number, number>>({});
  const { toast } = useToast();

  const featuredMovie = movies.find(movie => movie.featured) || movies[0];

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          movie.director.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          movie.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
  }, [searchTerm, selectedGenre]);

  const handleRate = (movieId: number, rating: number) => {
    setUserRatings(prev => ({ ...prev, [movieId]: rating }));
    const movie = movies.find(m => m.id === movieId);
    toast({
      title: "Rating Saved!",
      description: `You rated "${movie?.title}" ${rating} star${rating !== 1 ? 's' : ''}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <HeroSection featuredMovie={featuredMovie} />
        
        <div className="space-y-8">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-bold text-foreground">
              Discover & Rate Movies
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of movies and share your ratings with the community
            </p>
          </div>
          
          <div className="space-y-6">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by title, director, or description..."
            />
            
            <GenreFilter
              selectedGenre={selectedGenre}
              onGenreChange={setSelectedGenre}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMovies.map((movie, index) => (
              <div
                key={movie.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <MovieCard
                  movie={{ ...movie, userRating: userRatings[movie.id] }}
                  onRate={handleRate}
                />
              </div>
            ))}
          </div>
          
          {filteredMovies.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-muted-foreground mb-2">
                No movies found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </main>
      
      <footer className="bg-cinema-surface border-t border-border mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 CineRate. Discover, Rate, and Share your movie experiences.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
