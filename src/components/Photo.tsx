import type { PhotoAsset } from '@/lib/photos';

type Props = {
  photo: PhotoAsset;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function Photo({ photo, alt, sizes, priority = false, className }: Props) {
  return (
    <picture>
      <source type="image/avif" srcSet={photo.srcSet.avif} sizes={sizes} />
      <source type="image/webp" srcSet={photo.srcSet.webp} sizes={sizes} />
      <img
        src={photo.src}
        srcSet={photo.srcSet.webp}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
