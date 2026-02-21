import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'campaign-planner',
    loadComponent: () =>
      import('./features/campaign-planner/campaign-planner/campaign-planner')
        .then(m => m.CampaignPlanner)
  },
  {
    path: '',
    redirectTo: 'campaign-planner',
    pathMatch: 'full'
  },
  {
    path: 'inventory/add',
    loadComponent: () =>
      import('./features/inventory/add-inventory/add-inventory/add-inventory')
        .then(m => m.AddInventory)
  }
];
