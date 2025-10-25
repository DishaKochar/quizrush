import { Routes } from '@angular/router';

export const PLAYER_ROUTES: Routes = [
  { 
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full' 
  },
  {
    path: 'welcome',
    loadComponent: () => import('./pages/welcome/welcome').then((c) => c.Welcome),
  },
  { 
    path: 'quiz',
    loadComponent: () => import('./pages/quiz/quiz').then((c) => c.Quiz) 
  },
  {
    path: 'leaderboard',
    loadComponent: () => import('./pages/leaderboard/leaderboard').then((c) => c.Leaderboard),
  },
];
