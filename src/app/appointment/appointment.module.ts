import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/shared/shared.module';

import { AppointmentRoutingModule } from './appointment-routing.module';
import { StatisticsComponent } from './statistics/statistics.component';

import { StatisticsService } from './statistics/statistics.service';


@NgModule({
  declarations: [
    StatisticsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    SharedModule,
    AppointmentRoutingModule
  ],
  providers: [
    StatisticsService
  ]
})
export class AppointmentModule { }
