import { useEffect, useLayoutEffect, useRef } from 'react';
import Hero from '../components/hero';
import Categories from '../components/categories';
import { useSearchParams } from 'react-router-dom';
import Recipes from '../components/recipes';
import { useAppDispatch } from '../hooks/redux-hooks.ts';
import {
  fetchAreas,
  fetchCategories,
  fetchIngredients,
  fetchTestimonials,
} from '../redux/catalog/catalog-operations.ts';
import Testimonials from '../components/testimonials';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategoryId = searchParams.get('category');
  const selectedCategoryName = searchParams.get('categoryName') ?? undefined;
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollOnCommitRef = useRef(false);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchIngredients());
    dispatch(fetchAreas());
    dispatch(fetchTestimonials());
  }, [dispatch]);

  // setSearchParams commits in a startTransition: scrolling in the handler runs before Recipes mount.
  useLayoutEffect(() => {
    if (!scrollOnCommitRef.current) return;
    scrollOnCommitRef.current = false;
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedCategoryId]);

  const handleSelectCategory = (id: string) => {
    scrollOnCommitRef.current = true;
    setSearchParams({ category: id });
  };

  const handleBackToCategories = () => {
    setSearchParams({});
  };

  return (
    <>
      <Hero />

      <div ref={sectionRef}>
        {selectedCategoryId ? (
          <Recipes
            key={selectedCategoryId}
            categoryId={selectedCategoryId}
            categoryName={selectedCategoryName}
            onBack={handleBackToCategories}
          />
        ) : (
          <Categories onSelectCategory={handleSelectCategory} />
        )}
      </div>

      <Testimonials />
    </>
  );
}
