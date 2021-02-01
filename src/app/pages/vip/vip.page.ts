import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { catchError, finalize } from 'rxjs/operators';
import { WsOlympusService } from 'src/app/services/ws-olympus.service';

@Component({
  selector: 'app-vip',
  templateUrl: './vip.page.html',
  styleUrls: ['./vip.page.scss'],
})
export class VipPage implements OnInit {
  usuario:any;
  

  constructor(private storage:Storage,private webService:WsOlympusService) { }

  ngOnInit() {
    this.storage.get('usuario').then((usuario)=>{
      this.storage.get("token").then((token)=>{
        this.usuario=usuario;
        this.webService.presentLoading().then(()=>{
          this.webService.creditos(this.usuario.usuario.usuario,this.usuario.usuario.license,token).pipe(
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
                this.usuario=
                  {
                    'usuario': datos.usuario
                  }
                  this.storage.set('usuario',this.usuario).then(()=>{
                    document.getElementById("creditosvip").innerHTML=this.usuario.usuario.credits;
                  });
              }else{
                this.webService.presentToast(datos.mensaje);
              }
            }));
        })
      });
     
     
    })
  }
}
