import { Routes } from '@angular/router';
import { TrackingPageComponent } from './features/tracking/tracking-page/tracking-page.component';

export const routes: Routes = [
  {
    path: '',
    component: TrackingPageComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];