import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'books' },
  {
    path: 'books',
    loadComponent: () => import('./pages/books/books').then((m) => m.Books),
    title: 'Books · Yala',
  },
  { path: '**', redirectTo: 'books' },
];
