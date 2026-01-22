import { DietaryPreference } from '@/types';

export const DIETARY_CATEGORIES: Record<DietaryPreference, string[]> = {
  omnivore: [],
  vegetarian: ['Vegetarian', 'Vegan', 'Pasta', 'Side', 'Dessert', 'Breakfast'],
  vegan: ['Vegan'],
  pescatarian: ['Seafood', 'Vegetarian', 'Vegan', 'Pasta', 'Side', 'Dessert', 'Breakfast'],
  'no-pork': [],
  'no-beef': [],
};

export const EXCLUDED_INGREDIENTS: Record<DietaryPreference, string[]> = {
  omnivore: [],
  vegetarian: ['chicken', 'beef', 'pork', 'lamb', 'bacon', 'ham', 'turkey', 'duck', 'veal', 'sausage', 'mince', 'meat'],
  vegan: ['chicken', 'beef', 'pork', 'lamb', 'bacon', 'ham', 'turkey', 'duck', 'veal', 'sausage', 'mince', 'meat', 'milk', 'cheese', 'butter', 'cream', 'egg', 'eggs', 'yogurt', 'honey'],
  pescatarian: ['chicken', 'beef', 'pork', 'lamb', 'bacon', 'ham', 'turkey', 'duck', 'veal', 'sausage', 'mince', 'meat'],
  'no-pork': ['pork', 'bacon', 'ham', 'prosciutto', 'pancetta', 'chorizo', 'sausage'],
  'no-beef': ['beef', 'steak', 'veal', 'brisket'],
};

export const DIETARY_LABELS: Record<DietaryPreference, string> = {
  omnivore: 'No Restrictions',
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  pescatarian: 'Pescatarian',
  'no-pork': 'No Pork',
  'no-beef': 'No Beef',
};
