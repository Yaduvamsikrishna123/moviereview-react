import { genres } from '@/data/movies';
import { Button } from '@/components/ui/button';

interface GenreFilterProps {
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
}

export const GenreFilter = ({ selectedGenre, onGenreChange }: GenreFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {genres.map((genre) => (
        <Button
          key={genre}
          variant={selectedGenre === genre ? "default" : "secondary"}
          size="sm"
          onClick={() => onGenreChange(genre)}
          className={`smooth-transition ${
            selectedGenre === genre
              ? 'bg-cinema-gold text-cinema-dark hover:bg-cinema-gold/90 glow-effect'
              : 'bg-cinema-surface hover:bg-cinema-surface-hover border border-cinema-surface-hover'
          }`}
        >
          {genre}
        </Button>
      ))}
    </div>
  );
};