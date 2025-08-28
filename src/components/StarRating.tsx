import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  onRate?: (rating: number) => void;
  size?: number;
  readonly?: boolean;
}

export const StarRating = ({ rating, onRate, size = 20, readonly = false }: StarRatingProps) => {
  const [hover, setHover] = useState(0);
  
  const handleClick = (value: number) => {
    if (!readonly && onRate) {
      onRate(value);
    }
  };

  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={`star ${
            (hover || rating) >= star ? 'filled' : ''
          } ${readonly ? 'cursor-default' : 'cursor-pointer'}`}
          fill={(hover || rating) >= star ? 'currentColor' : 'none'}
          onMouseEnter={!readonly ? () => setHover(star) : undefined}
          onMouseLeave={!readonly ? () => setHover(0) : undefined}
          onClick={() => handleClick(star)}
        />
      ))}
    </div>
  );
};