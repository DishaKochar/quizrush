import { Routes } from '@angular/router';

export const routes: Routes = [
    {
      path: '',
      loadComponent: () =>
        import('./features/home/home').then(m => m.Home),
    },
    {
      path: 'player',
      loadChildren: () =>
        import('./features/player/player.routes').then(r => r.PLAYER_ROUTES),
    },
    {
      path: 'host',
      loadChildren: () =>
        import('./features/host/host.routes').then(r => r.HOST_ROUTES),
    },
    {
      path: '**',
      redirectTo: '',
      pathMatch: 'full',
    },
];

