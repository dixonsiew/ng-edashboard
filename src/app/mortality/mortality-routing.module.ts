import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TotalDeathComponent } from './mortality/total-death/total-death.component';
import { CauseOfDeathComponent } from './mortality/cause-of-death/cause-of-death.component';

const routes: Routes = [
  {
    path: 'total-death',
    component: TotalDeathComponent
  },
  {
    path: 'total-death-case',
    component: CauseOfDeathComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MortalityRoutingModule { }
