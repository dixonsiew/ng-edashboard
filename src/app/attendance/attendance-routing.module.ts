import { NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { OutpatientAttendanceComponent } from './outpatient/outpatient.component';

const routes: Routes = [
  {
    path: 'outpatient',
    component: OutpatientAttendanceComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class AttendanceRoutingModule { }