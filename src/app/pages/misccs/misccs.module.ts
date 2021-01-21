import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MisccsPageRoutingModule } from './misccs-routing.module';

import { MisccsPage } from './misccs.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MisccsPageRoutingModule
  ],
  declarations: [MisccsPage]
})
export class MisccsPageModule {}
