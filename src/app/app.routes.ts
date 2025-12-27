import { Routes } from '@angular/router';
import { DashboardPage } from './gifs/pages/dashboard-page/dashboard-page';
import { TrendingPage } from './gifs/pages/trending-page/trending-page';
import { SearchPage } from './gifs/pages/search-page/search-page';

export const routes: Routes = [
  {
    path: "dashboard",
    loadComponent: () => import("./gifs/pages/dashboard-page/dashboard-page").then(c => c.DashboardPage),
    children: [
      {
        path: "trending",
        loadComponent: () => import("./gifs/pages/trending-page/trending-page").then(c => c.TrendingPage)
      },

      {
        path: "search",
        loadComponent: () => import("./gifs/pages/search-page/search-page").then(c => c.SearchPage)
      },

       {
        path: "history/:query",
        loadComponent: () => import("./gifs/pages/gifs-history/gifs-history").then(c => c.GifsHistory)
      },

      {
        path: "**",
        redirectTo: "trending"
      }
    ]
  },

  {
    path: "**",
    redirectTo: "dashboard"
  }
];
