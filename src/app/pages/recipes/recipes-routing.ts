import { Routes } from '@angular/router';

export const RECIPES_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'all',
    title: 'All Recipes',
    pathMatch: 'full'
  },
  {
    path: 'all',
    title: 'All Recipes',
    loadComponent: () => import('./recipes-all/recipes-all').then(m => m.RecipesAll),
  },
  {
    path: 'new',
    title: 'New Recipes',
    loadComponent: () => import('./recipes-new/recipes-new').then(m => m.RecipesNew),
  },
  {
    path: ':id',
    title: 'Current Recipe',
    loadComponent: () => import('./recipes-details/recipes-details').then(m => m.RecipesDetails),
  }
];