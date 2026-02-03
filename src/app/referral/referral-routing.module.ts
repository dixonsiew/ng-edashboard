import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ExternalComponent } from './external/external.component';
import { InternalComponent } from './internal/internal.component';

const routes: Routes = [
  {
    path: 'external',
    component: ExternalComponent
  },
  {
    path: 'internal',
    component: InternalComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReferralRoutingModule { }
