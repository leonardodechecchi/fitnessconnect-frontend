import { Routes } from '@angular/router';
import { authRoutes } from './core/auth/auth.routes';
import { chatRoutes } from './features/chat/chat.routes';
import { trainerRoutes } from './features/trainer/trainer.routes';

export const routes: Routes = [...authRoutes, ...trainerRoutes, ...chatRoutes];
