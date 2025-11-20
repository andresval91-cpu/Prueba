import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { MutantCheckerComponent } from './components/mutant-checker/mutant-checker';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'mutant-checker', component: MutantCheckerComponent },
];
