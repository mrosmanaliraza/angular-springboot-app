import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {providePrimeNG} from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    providePrimeNG({
       license: 'eyJpZCI6ImZhNDdiOWEwLWYzYjUtNDViYS04NTNjLTkzNjYxZGVlYjBhYSIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODQzNjc4NjEsImV4cCI6MTgxNTkwMzg2MX0.HQPPhEYk5vJ_iv4TX1FhiNy_JZu1QK3XGB4IHl63gbOKWfnjQAqcpkPTsDF7DM-D4XR3aelr1nYPPhUsRG8zDw',
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: false, // This turns off automatic dark mode
          cssLayer: {
            name: 'primeng',
             order: 'theme, base, primeng'
            // order: 'bootstrap, tailwind-base, primeng, tailwind-utilities'
          }
        },
      },
    }),
  ]
};
