import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChekerPage } from './cheker.page';

const routes: Routes = [
  {
    path: '',
    component: ChekerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChekerPageRoutingModule {}
