import { Film, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cinema-gold rounded-lg">
              <Film className="text-cinema-dark" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-cinema-gold">CineRate</h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">Movies</a>
            <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">TV Shows</a>
            <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">Reviews</a>
            <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">Watchlist</a>
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm">Sign In</Button>
            <Button size="sm" className="bg-cinema-gold text-cinema-dark hover:bg-cinema-gold/90">
              Sign Up
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">Movies</a>
              <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">TV Shows</a>
              <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">Reviews</a>
              <a href="#" className="text-foreground hover:text-cinema-gold transition-colors">Watchlist</a>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm">Sign In</Button>
                <Button size="sm" className="bg-cinema-gold text-cinema-dark hover:bg-cinema-gold/90">
                  Sign Up
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};