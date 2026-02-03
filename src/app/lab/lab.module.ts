import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';

import { LabRoutingModule } from './lab-routing.module';
import { ServiceClassComponent as LabServiceClassComponent } from './lab/service-class/service-class.component';
import { ChargesComponent as LabChargesComponent } from './lab/charges/charges.component';
import { KpiStatisticsComponent as LabKpiStatisticsComponent} from './lab/kpi-statistics/kpi-statistics.component';

import { LabService } from './lab/lab.service';


@NgModule({
  declarations: [
    LabServiceClassComponent,
    LabChargesComponent,
    LabKpiStatisticsComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    LabRoutingModule
  ],
  providers: [
    LabService
  ]
})
export class LabModule { }
