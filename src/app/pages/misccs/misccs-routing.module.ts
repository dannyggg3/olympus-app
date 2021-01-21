import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MisccsPage } from './misccs.page';

const routes: Routes = [
  {
    path: '',
    component: MisccsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MisccsPageRoutingModule {}
