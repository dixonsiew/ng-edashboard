import { NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { AdmissionReportComponent } from './report/report.component';
const routes: Routes = [
  {
    path: 'report',
    component: AdmissionReportComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class AdmissionRoutingModule { }