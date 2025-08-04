import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { About } from './about/about';
import { User } from './user/user';
import { NoPage } from './no-page/no-page';
import { AboutCompany } from './about-company/about-company';
import { AboutMe } from './about-me/about-me';

export const routes: Routes = [
  { path: 'home', component: Home },
  {
    path: 'about',
    component: About,
    children: [
      { path: 'company', component: AboutCompany },
      { path: 'me', component: AboutMe },
    ],
  },
  { path: 'login', component: Login },
  { path: 'user/:id', component: User },
  //   { path: 'user', component: User },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: NoPage },
  // Add more routes here
];
