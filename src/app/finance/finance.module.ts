import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { SharedModule } from 'src/app/shared/shared.module';

import { FinanceRoutingModule } from './finance-routing.module';
import { ArAgeingComponent } from './ar-ageing/ar-ageing.component';

import { ArAgeingService } from './ar-ageing/ar-ageing.service';


@NgModule({
  declarations: [
    ArAgeingComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    BsDropdownModule.forRoot(),
    SharedModule,
    FinanceRoutingModule
  ],
  providers: [
    ArAgeingService
  ]
})
export class FinanceModule { }
