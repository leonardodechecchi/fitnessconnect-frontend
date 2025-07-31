import { Routes } from '@angular/router';
import { TrainerDetailPage } from './detail/trainer-detail-page';
import { TrainerPage } from './trainer-page';

export const trainerRoutes: Routes = [
  {
    path: 'trainers',
    component: TrainerPage,
  },
  {
    path: 'trainers/:trainerId',
    component: TrainerDetailPage,
  },
];
