import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
    title: 'Dashboard'
  },
  {
    path: 'dashboard',
    title: 'Dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
  },
  {
    path: 'timesheet',
    title: 'Timesheet',
    loadComponent: () => import('./pages/timesheet/timesheet.component').then(m => m.TimesheetComponent),
  },
  {
    path: 'recipes',
    title: 'Recipes',
    loadComponent: () => import('./pages/recipes/recipes').then(m => m.Recipes),
    loadChildren: () => import('./pages/recipes/recipes-routing').then(m => m.RECIPES_ROUTES)
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
