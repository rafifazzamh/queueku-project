import { useState, type ReactNode } from "react";

interface LandingAssetImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}

/**
 * Renders the original image asset from `src`, falling back gracefully
 * to a coded visual placeholder if the asset file has not been added yet.
 */
export function LandingAssetImage({
  src,
  alt,
  className,
  fallback,
}: LandingAssetImageProps) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setUnavailable(true)}
      onLoad={(event) => {
        if (event.currentTarget.naturalWidth === 0) {
          setUnavailable(true);
        }
      }}
    />
  );
}
