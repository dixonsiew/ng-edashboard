import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ArAgeingComponent } from './ar-ageing/ar-ageing.component';

const routes: Routes = [
  {
    path: 'ar-ageing',
    component: ArAgeingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FinanceRoutingModule { }
