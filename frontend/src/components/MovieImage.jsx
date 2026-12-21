import React, { useEffect, useState } from 'react';
import fallbackPoster from '../assets/movie-poster-fallback.svg';

const MovieImage = ({
  src,
  title,
  type = 'poster',
  className = '',
  loading = 'lazy',
}) => {
  const requestedSrc = typeof src === 'string' && src.trim() ? src.trim() : fallbackPoster;
  const [imageSrc, setImageSrc] = useState(requestedSrc);
  const [isLoading, setIsLoading] = useState(true);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    setImageSrc(requestedSrc);
    setIsLoading(true);
    setHasFailed(false);
  }, [requestedSrc]);

  const handleError = () => {
    if (imageSrc !== fallbackPoster) {
      setImageSrc(fallbackPoster);
      setIsLoading(true);
      return;
    }

    setIsLoading(false);
    setHasFailed(true);
  };

  return (
    <div
      className={`movie-image movie-image--${type} ${className}`.trim()}
      role={hasFailed ? 'img' : undefined}
      aria-label={hasFailed ? `${title} poster unavailable` : undefined}
    >
      {isLoading && <span className="movie-image__loading" aria-hidden="true" />}
      {!hasFailed && (
        <img
          src={imageSrc}
          alt={`${title}${type === 'backdrop' ? ' backdrop' : ' poster'}`}
          loading={loading}
          decoding="async"
          onLoad={() => setIsLoading(false)}
          onError={handleError}
        />
      )}
    </div>
  );
};

export default MovieImage;
