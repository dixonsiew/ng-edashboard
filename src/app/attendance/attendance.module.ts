import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/shared/shared.module';

import { AttendanceRoutingModule } from './attendance-routing.module';
import { OutpatientAttendanceComponent } from './outpatient/outpatient.component';

import { OutpatientAttendanceService } from './outpatient/outpatient.service';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';


@NgModule({
  declarations: [
    OutpatientAttendanceComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    BsDropdownModule.forRoot(),
    SharedModule,
    AttendanceRoutingModule
  ],
  providers: [
    OutpatientAttendanceService
  ]
})
export class AttendanceModule { }
