import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChekerPageRoutingModule } from './cheker-routing.module';

import { ChekerPage } from './cheker.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChekerPageRoutingModule
  ],
  declarations: [ChekerPage]
})
export class ChekerPageModule {}
