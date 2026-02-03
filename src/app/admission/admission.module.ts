import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/shared/shared.module';

import { AdmissionRoutingModule } from './admission-routing.module';
import { AdmissionReportComponent } from './report/report.component';
import { ReportService } from './report/report.service';

import { BsDropdownModule } from 'ngx-bootstrap/dropdown';


@NgModule({
  declarations: [
    AdmissionReportComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    BsDropdownModule.forRoot(),
    SharedModule,
    AdmissionRoutingModule
  ],
  providers: [
    ReportService
  ]
})
export class AdmissionModule { }
