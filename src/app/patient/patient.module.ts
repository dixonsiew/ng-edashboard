import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { SharedModule } from 'src/app/shared/shared.module';

import { PatientRoutingModule } from './patient-routing.module';
import { OutpatientComponent } from './outpatient/outpatient.component';
import { InpatientComponent } from './inpatient/inpatient.component';

import { OutpatientService } from './outpatient/outpatient.service';
import { InpatientService } from './inpatient/inpatient.service';


@NgModule({
  declarations: [
    OutpatientComponent,
    InpatientComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    BsDropdownModule.forRoot(),
    SharedModule,
    PatientRoutingModule
  ],
  providers: [
    OutpatientService,
    InpatientService
  ]
})
export class PatientModule { }
