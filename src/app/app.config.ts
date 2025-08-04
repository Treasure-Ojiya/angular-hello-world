import {
  ApplicationConfig,
  provideZoneChangeDetection,
  importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations'; // Uncommented
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { MatSlideToggleModule } from '@angular/material/slide-toggle';
// import { MatSliderModule } from '@angular/material/slider';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { OrganizationModule } from './organization/organization-module';
import { App } from './app';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(), // REQUIRED for Angular Material - now uncommented
    provideClientHydration(), // Added for server-side rendering compatibility
    provideHttpClient(), // Added for HTTP requests
    // importProvidersFrom(
    //   // FormsModule,
    //   // ReactiveFormsModule,
    //   MatSlideToggleModule, // Added Material module here
    //   MatSliderModule
    // ),
  ],
};

// import {
//   ApplicationConfig,
//   provideZoneChangeDetection,
//   importProvidersFrom,
// } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { routes } from './app.routes';
// import { provideAnimations } from '@angular/platform-browser/animations';
// import { provideHttpClient } from '@angular/common/http';
// import { provideMaterial } from './material.provider'; // We'll create this

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideZoneChangeDetection({ eventCoalescing: true }),
//     provideRouter(routes),
//     provideAnimations(),
//     provideHttpClient(),
//     provideMaterial(), // Our new Material provider
//     // importProvidersFrom(FormsModule, ReactiveFormsModule),
//   ],
// };
