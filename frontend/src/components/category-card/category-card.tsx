import { Icon } from '@/components/icon/icon';
import css from './category-card.module.css';
import { CategoryImageName } from '@/components/category-card/category-picture/category-images';
import { CategoryPicture } from '@/components/category-card/category-picture';

interface CategoryCardProps {
  id: string;
  name: string;
  imageKey?: CategoryImageName | null;
  onSelect: (categoryId: string) => void;
};

const CategoryCard = ({ id, name, imageKey, onSelect }: CategoryCardProps) => {
  return (
    <article className={css.card} onClick={() => onSelect(id)}>
      {imageKey && <CategoryPicture name={imageKey} />}

      <div className={css.footer}>
        <span className={css.badge}>{name}</span>

        <button
          type="button"
          className={css.arrowCircle}
          aria-label={`Select ${name} category`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(id);
          }}
        >
          <Icon name="icon-arrow-up-right" width={18} height={18} />
        </button>
      </div>
    </article>
  );
};

export default CategoryCard;
