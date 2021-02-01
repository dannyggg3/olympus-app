import { Component, OnInit } from '@angular/core';
import { MenuController, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { catchError, finalize } from 'rxjs/operators';
import { WsOlympusService } from 'src/app/services/ws-olympus.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  Datos:any;
  usuario:string="";
  clave:string="";

  constructor(private router:NavController,private menu:MenuController,private webService:WsOlympusService,private storage:Storage) { 

    this.menu.enable(false,"menuPrincipal");
  }

  ngOnInit() {
  }

  ingresar(){

    if(this.usuario=="" || this.clave==""){
      this.webService.presentToast("Ingrese los datos");
    }else{
      this.storage.get('token').then((token)=>{
        let tokenId:string=token;
        this.webService.presentLoading().then(()=>{
          this.webService.login(this.usuario,this.clave,tokenId).pipe(
              catchError(async (error)=>{
                await this.webService.loading.dismiss();
                this.webService.presentToast("No existe conexion "+error.error.text);
                //console.log(error);
              }),
              finalize(async () => {
                  await this.webService.loading.dismiss();
              }))
            .subscribe((data=>{
              let datos:any=data
              //console.log(datos);
              
              if(datos.estado=="ok"){
                this.Datos=
                  {
                    'usuario': datos.usuario
                  }
                  this.storage.set('usuario',this.Datos).then(()=>{
                    
                      this.router.navigateRoot('/cc-gen');
                    
                    
                  });
                this.webService.presentToast(datos.mensaje).then(()=>{
    
                });
              }else{
                this.webService.presentToast(datos.mensaje);
              }
            }));
        })
      })
      

    }
    

    
  }

}
