export interface CategoryImageData {
  file: string;
  width: number;
  height: number;
  alt: string;
}

export const CATEGORY_IMAGES = {
  beef: { file: 'beef', width: 546, height: 369, alt: 'Beef' },
  breakfast: { file: 'breakfast', width: 550, height: 369, alt: 'Breakfast' },
  chicken: { file: 'chicken', width: 633, height: 369, alt: 'Chicken' },
  dessert: { file: 'dessert', width: 640, height: 369, alt: 'Dessert' },
  goat: { file: 'goat', width: 543, height: 369, alt: 'Goat' },
  lamb: { file: 'lamb', width: 590, height: 369, alt: 'Lamb' },
  miscellaneous: { file: 'miscellaneous', width: 355, height: 369, alt: 'Miscellaneous' },
  pasta: { file: 'pasta', width: 546, height: 369, alt: 'Pasta' },
  pork: { file: 'pork', width: 610, height: 402, alt: 'Pork' },
  seafood: { file: 'seafood', width: 637, height: 369, alt: 'Seafood' },
  side: { file: 'side', width: 633, height: 369, alt: 'Side' },
  soup: { file: 'soup', width: 633, height: 369, alt: 'Soup' },
  starter: { file: 'starter', width: 637, height: 369, alt: 'Starter' },
  vegan: { file: 'vegan', width: 633, height: 369, alt: 'Vegan' },
  vegetarian: { file: 'vegetarian', width: 619, height: 417, alt: 'Vegetarian' },
} satisfies Record<string, CategoryImageData>;

export function getCategoryImageName(name: string): CategoryImageName | null {
  const key = name.toLowerCase();

  return key in CATEGORY_IMAGES ? (key as CategoryImageName) : null;
}

export type CategoryImageName = keyof typeof CATEGORY_IMAGES;
