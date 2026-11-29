import { useEffect, useState } from 'react';
import { FALLBACK_PLANT_IMAGE } from '../utils/formatters';

export default function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_PLANT_IMAGE);

  useEffect(() => {
    setImgSrc(src || FALLBACK_PLANT_IMAGE);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt || 'GreenRoots Nursery plant'}
      loading={loading}
      onError={() => {
        if (imgSrc !== FALLBACK_PLANT_IMAGE) {
          setImgSrc(FALLBACK_PLANT_IMAGE);
        }
      }}
      className={className}
    />
  );
}
