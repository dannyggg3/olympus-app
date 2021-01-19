import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CcGenPageRoutingModule } from './cc-gen-routing.module';

import { CcGenPage } from './cc-gen.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CcGenPageRoutingModule
  ],
  declarations: [CcGenPage]
})
export class CcGenPageModule {}
