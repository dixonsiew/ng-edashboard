import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from 'src/app/shared/shared.module';

import { ReferralRoutingModule } from './referral-routing.module';
import { ExternalComponent } from './external/external.component';
import { InternalComponent } from './internal/internal.component';

import { ExternalService } from './external/external.service';
import { InternalService } from './internal/internal.service';


@NgModule({
  declarations: [
    ExternalComponent,
    InternalComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    SharedModule,
    ReferralRoutingModule
  ],
  providers: [
    ExternalService,
    InternalService
  ]
})
export class ReferralModule { }
