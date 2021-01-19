import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CcGenPage } from './cc-gen.page';

const routes: Routes = [
  {
    path: '',
    component: CcGenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CcGenPageRoutingModule {}
