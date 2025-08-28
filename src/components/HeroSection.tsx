import { Movie } from '@/data/movies';
import { StarRating } from './StarRating';
import { Play, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  featuredMovie: Movie;
}

export const HeroSection = ({ featuredMovie }: HeroSectionProps) => {
  return (
    <div className="relative h-[70vh] overflow-hidden rounded-2xl mb-12">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${featuredMovie.poster})` }}
      />
      <div className="absolute inset-0 hero-gradient" />
      
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl space-y-6 animate-fade-in">
            <div className="flex items-center gap-4 text-sm">
              <span className="px-3 py-1 bg-cinema-gold text-cinema-dark rounded-full font-medium">
                Featured
              </span>
              <div className="flex items-center gap-2 text-cinema-gold">
                <Calendar size={16} />
                <span>{featuredMovie.year}</span>
              </div>
              <div className="flex items-center gap-2 text-cinema-gold">
                <Clock size={16} />
                <span>{featuredMovie.duration}</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              {featuredMovie.title}
            </h1>
            
            <p className="text-xl text-white/90 leading-relaxed">
              {featuredMovie.description}
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <StarRating rating={featuredMovie.rating} readonly size={24} />
                <span className="text-cinema-gold font-bold text-lg">
                  {featuredMovie.rating}/5
                </span>
              </div>
              
              <div className="text-white/70">
                Directed by {featuredMovie.director}
              </div>
            </div>
            
            <div className="flex gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-cinema-gold text-cinema-dark hover:bg-cinema-gold/90 font-bold px-8 glow-effect"
              >
                <Play className="mr-2" size={20} />
                Watch Trailer
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 px-8"
              >
                More Info
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};