import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ServiceClassComponent as LabServiceClassComponent } from './lab/service-class/service-class.component';
import { ChargesComponent as LabChargesComponent } from './lab/charges/charges.component';
import { KpiStatisticsComponent as LabKpiStatisticsComponent} from './lab/kpi-statistics/kpi-statistics.component';

const routes: Routes = [
  {
    path: 'index',
    children: [
      {
        path: 'service-class',
        component: LabServiceClassComponent
      },
      {
        path: 'charges',
        component: LabChargesComponent
      },
      {
        path: 'kpi-statistics',
        component: LabKpiStatisticsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LabRoutingModule { }
