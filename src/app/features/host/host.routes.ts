import { Routes } from '@angular/router';
import { CreateQuiz } from './pages/create-quiz/create-quiz';

export const HOST_ROUTES: Routes = [
  { 
    path: '',
    redirectTo: 'create-quiz',
    pathMatch: 'full' 
  },
  {
    path: 'create-quiz',
    loadComponent: () => import('./pages/create-quiz/create-quiz').then((c) => c.CreateQuiz),
  },
];
