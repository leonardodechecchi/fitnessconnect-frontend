import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { definePreset } from '@primeuix/themes';
import Lara from '@primeuix/themes/lara';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { credentialInterceptor } from './core/interceptors/credentials-interceptor';
import { refreshInterceptor } from './core/interceptors/refresh-interceptor';

const AppPreset = definePreset(Lara, {
  components: {
    menubar: {
      css: () =>
        `.p-menubar {
            background-color: white;
            border-radius: 0;
            border: 0;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            height: 4rem;
          }
        `,
    },
  },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(
      withInterceptors([credentialInterceptor, refreshInterceptor]),
    ),
    provideRouter(routes, withComponentInputBinding()),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: AppPreset,
        options: { darkModeSelector: '.my-app-dark' },
      },
    }),
  ],
};
