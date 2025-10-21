import { Routes } from '@angular/router';
import { PollutionListComponent } from './components/pollution-list/pollution-list';
import { PollutionFormComponent } from './components/pollution-form/pollution-form';
import { PollutionDetailComponent } from './components/pollution-detail/pollution-detail';

export const routes: Routes = [
  { path: '', redirectTo: '/pollutions', pathMatch: 'full' },
  { path: 'pollutions', component: PollutionListComponent },
  { path: 'new', component: PollutionFormComponent },
  { path: 'pollutions/:id', component: PollutionDetailComponent }
];