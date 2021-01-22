import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'folder/:id',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },  {
    path: 'cc-gen',
    loadChildren: () => import('./pages/cc-gen/cc-gen.module').then( m => m.CcGenPageModule)
  },
  {
    path: 'cheker',
    loadChildren: () => import('./pages/cheker/cheker.module').then( m => m.ChekerPageModule)
  },
  {
    path: 'vip',
    loadChildren: () => import('./pages/vip/vip.module').then( m => m.VipPageModule)
  },
  {
    path: 'misccs',
    loadChildren: () => import('./pages/misccs/misccs.module').then( m => m.MisccsPageModule)
  }

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, relativeLinkResolution: 'legacy' })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
