import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { OutpatientComponent } from './outpatient/outpatient.component';
import { InpatientComponent } from './inpatient/inpatient.component';

const routes: Routes = [
  {
    path: 'outpatient',
    component: OutpatientComponent
  },
  {
    path: 'inpatient',
    component: InpatientComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PatientRoutingModule { }
