import { useState } from 'react';
import clsx from 'clsx';
import {
  CATEGORY_IMAGES,
  type CategoryImageName,
} from '@/components/category-card/category-picture/category-images';
import css from './category-picture.module.css';

interface CategoryPictureProps {
  name: CategoryImageName;
  className?: string;
}

type ImageStatus = 'loading' | 'loaded' | 'error';

export function CategoryPicture({ name, className }: CategoryPictureProps) {
  const [status, setStatus] = useState<ImageStatus>('loading');
  const image = CATEGORY_IMAGES[name];

  const src = (density: '1x' | '2x', ext: string) =>
    `${import.meta.env.BASE_URL}images/categories/${image.file}-${density}.${ext}`;

  const srcSet = (ext: string) =>
    `${src('1x', ext)} 1x, ${src('2x', ext)} 2x`;

  return (
    <div className={clsx(css.media, className)}>
      {status !== 'loaded' && (
        <span className={css.placeholder} aria-hidden="true">
          {status === 'error' ? 'Failed to load' : <span className={css.spinner} />}
        </span>
      )}

      {status === 'loading' && (
        <span className="visually-hidden">Loading image</span>
      )}

      <picture>
        <source type="image/avif" srcSet={srcSet('avif')} />
        <source type="image/webp" srcSet={srcSet('webp')} />
        <img
          src={src('1x', 'png')}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className={clsx(css.image, status === 'loaded' && css.imageLoaded)}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      </picture>
    </div>
  );
}
