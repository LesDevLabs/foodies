import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { SectionTitle, SubTitle } from '@/components/ui';
import CategoryCard from '@/components/category-card';
import css from './categories.module.css';
import { useAppSelector } from '@/hooks/redux-hooks';
import { selectCategories } from '@/redux/catalog/catalog-selectors';

interface CategoriesProps {
  onSelectCategory: (id: string) => void;
}

const CATEGORY_IMAGES: Record<string, string> = {
  beef: `${import.meta.env.BASE_URL}images/beef.png`,
  breakfast: `${import.meta.env.BASE_URL}images/breakfast.png`,
  dessert: `${import.meta.env.BASE_URL}images/desserts.png`,
  lamb: `${import.meta.env.BASE_URL}images/lamb.png`,
  goat: `${import.meta.env.BASE_URL}images/goat.png`,
  miscellaneous: `${import.meta.env.BASE_URL}images/miscellaneous.png`,
  pasta: `${import.meta.env.BASE_URL}images/pasta.png`,
  pork: `${import.meta.env.BASE_URL}images/pork.png`,
  seafood: `${import.meta.env.BASE_URL}images/seafood.png`,
  side: `${import.meta.env.BASE_URL}images/side.png`,
  starter: `${import.meta.env.BASE_URL}images/starter.png`,
  chicken: `${import.meta.env.BASE_URL}images/chicken.png`,
  vegan: `${import.meta.env.BASE_URL}images/vegan.png`,
  vegetarian: `${import.meta.env.BASE_URL}images/vegetarian.png`,
  soup: `${import.meta.env.BASE_URL}images/soup.png`,
};

const CATEGORY_ORDER: Record<string, number> = {
  beef: 1,
  breakfast: 2,
  dessert: 3,
  lamb: 4,
  goat: 5,
  miscellaneous: 6,
  pasta: 7,
  pork: 8,
  seafood: 9,
  side: 10,
  starter: 11,
  chicken: 12,
  vegan: 13,
  vegetarian: 14,
  soup: 15,
};

const INITIAL_VISIBLE_COUNT = 11;

const Categories = ({ onSelectCategory }: CategoriesProps) => {
  const [showAll, setShowAll] = useState(false);
  const categories = useAppSelector(selectCategories);

  const sortedCategories = useMemo(
    () =>
      [...categories].sort((a, b) => {
        const orderA = CATEGORY_ORDER[a.name.toLowerCase()] ?? Number.MAX_SAFE_INTEGER;
        const orderB = CATEGORY_ORDER[b.name.toLowerCase()] ?? Number.MAX_SAFE_INTEGER;
        return orderA - orderB;
      }),
    [categories],
  );

  const visibleCategories = showAll
    ? sortedCategories
    : sortedCategories.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section className={clsx('container', css.wrapper)}>
      <div className={css.sectionHeader}>
        <SectionTitle>{"CATEGORIES"}</SectionTitle>
        <SubTitle>{'Discover a limitless world of culinary possibilities and enjoy exquisite recipes that combine taste, style and the warm atmosphere of the kitchen.'}</SubTitle>
      </div>

      <ul className={css.grid}>
        {visibleCategories.map((category) => (
          <li key={category.id} className={css.gridItem}>
            <CategoryCard
              id={category.id}
              name={category.name}
              image={CATEGORY_IMAGES[category.name.toLowerCase()]}
              onSelect={onSelectCategory}
            />
          </li>
        ))}

        {!showAll && categories.length > INITIAL_VISIBLE_COUNT && (
          <li className={css.gridItem}>
            <button type="button" className={css.allCategoriesBtn} onClick={() => setShowAll(true)}>
              ALL CATEGORIES
            </button>
          </li>
        )}
      </ul>
    </section>
  );
};

export default Categories;
