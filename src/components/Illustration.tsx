import { useState, useEffect } from 'react';
import { MaterialSymbol } from './m3/MaterialSymbol';
import { M3Surface } from './m3/M3Surface';

interface IllustrationProps {
  query: string;
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

const API_KEY = 'FPSX4ed0e7aa89d0b0b680f93a56febacf68';

export function Illustration({ query, className = '', size = 'medium' }: IllustrationProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIllustration = async () => {
      try {
        // Fetch illustrations from Freepik API
        const response = await fetch(
          `https://api.freepik.com/v1/resources/search?query=${encodeURIComponent(query)}&limit=1`,
          {
            headers: {
              'x-api-key': API_KEY,
              'Content-Type': 'application/json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Freepik API error: ${response.status}`);
        }

        const data = await response.json();
        
        // Get the first image from results
        if (data.data && data.data.length > 0) {
          const image = data.data[0];
          setImageUrl(image.image?.url || image.url);
        } else {
          // Fallback to emoji if no results
          setImageUrl(getFallbackEmoji(query));
        }
      } catch (error) {
        console.error('Error fetching from Freepik:', error);
        // Fallback to emoji on error
        setImageUrl(getFallbackEmoji(query));
      } finally {
        setIsLoading(false);
      }
    };

    fetchIllustration();
  }, [query]);

  const getFallbackEmoji = (query: string): string => {
    const fallbackImages: Record<string, string> = {
      'sound waves audio workshop': '🎵',
      'agenda schedule planning': '📋',
      'success checkmark confirmation': '✅',
      'brand logo identity': '🎨',
      'navigation compass direction': '🧭',
      'emotion feeling heart music': '❤️',
      'group discussion team': '👥',
      'audio analysis sound wave': '📊',
      'creative design art idea': '💡',
    };
    return fallbackImages[query] || '🎨';
  };

  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32',
  };

  if (isLoading) {
    return (
      <M3Surface variant="tonal" className={`flex items-center justify-center ${sizeClasses[size]} ${className}`}>
        <MaterialSymbol name="hourglass_empty" size={32} className="animate-pulse" />
      </M3Surface>
    );
  }

  if (!imageUrl) {
    return (
      <M3Surface variant="tonal" className={`flex items-center justify-center ${sizeClasses[size]} ${className}`}>
        <MaterialSymbol name="image_not_supported" size={32} />
      </M3Surface>
    );
  }

  // Check if it's an emoji or a URL
  const isEmoji = imageUrl.length <= 4;

  return (
    <div className={`flex items-center justify-center ${sizeClasses[size]} ${className}`}>
      {isEmoji ? (
        <span className="text-6xl">{imageUrl}</span>
      ) : (
        <img src={imageUrl} alt={query} className="h-full w-full object-contain" />
      )}
    </div>
  );
}
