import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopoverModule } from 'ngx-bootstrap/popover';

import { PopoverInfoComponent } from './components/popover-info/popover-info.component';



@NgModule({
  declarations: [
    PopoverInfoComponent
  ],
  imports: [
    CommonModule,
    PopoverModule.forRoot()
  ],
  exports: [
    PopoverInfoComponent
  ]
})
export class SharedModule { }
