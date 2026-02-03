import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { SharedModule } from 'src/app/shared/shared.module';

import { MortalityRoutingModule } from './mortality-routing.module';
import { TotalDeathComponent } from './mortality/total-death/total-death.component';
import { CauseOfDeathComponent } from './mortality/cause-of-death/cause-of-death.component';

import { MortalityService } from './mortality/mortality.service';


@NgModule({
  declarations: [
    TotalDeathComponent,
    CauseOfDeathComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    BsDropdownModule.forRoot(),
    SharedModule,
    MortalityRoutingModule
  ],
  providers: [
    MortalityService
  ]
})
export class MortalityModule { }
