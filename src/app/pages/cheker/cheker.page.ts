import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { catchError, finalize } from 'rxjs/operators';
import { WsOlympusService } from 'src/app/services/ws-olympus.service';

@Component({
  selector: 'app-cheker',
  templateUrl: './cheker.page.html',
  styleUrls: ['./cheker.page.scss'],
})
export class ChekerPage implements OnInit {

  usuario:any;
  gates:any;
  gate:string="";
  ccs:string="";
  deads:string="";
  lives:string="";
  identificador:string="";

  constructor(private storage:Storage,private webService:WsOlympusService) { }

  ngOnInit() {
    this.storage.get('usuario').then((usuario)=>{
      this.usuario=usuario;
      this.webService.presentLoading().then(()=>{
        this.webService.creditos(this.usuario.usuario.usuario,this.usuario.usuario.license).pipe(
            catchError(async (error)=>{
              await this.webService.loading.dismiss();
              this.webService.presentToast("No existe conexion "+error.error.text);
              console.log(error);
            }),
            finalize(async () => {
                await this.webService.loading.dismiss();
            }))
          .subscribe((data=>{
            let datos:any=data
            console.log(datos);
            if(datos.estado=="ok"){
              this.usuario=
                {
                  'usuario': datos.usuario
                }
                this.storage.set('usuario',this.usuario).then(()=>{
                  this.storage.get("ccs").then((ccs)=>{
                    this.ccs=ccs.trim();
                    this.gates=datos.gates;
                    document.getElementById("creditos").innerHTML=this.usuario.usuario.credits;
                  })
                  
                });
            }else{
              this.webService.presentToast(datos.mensaje);
            }
          }));
      })
     
    })
  }

  enviar(){
     this.identificador=Math.floor(Math.random() * 598989571).toString();
     this.webService.presentToast("IDENTIFICADOR "+this.identificador);
     
    this.webService.presentLoading().then(()=>{
      this.webService.enviarccs(this.usuario.usuario.usuario,this.usuario.usuario.license,this.ccs,this.identificador).pipe(
          catchError(async (error)=>{
            await this.webService.loading.dismiss();
            this.webService.presentToast("No existe conexion "+error.error.text);
            console.log(error);
          }),
          finalize(async () => {
              await this.webService.loading.dismiss();
          }))
        .subscribe((data=>{
          let datos:any=data
          console.log(datos);
          if(datos.estado=="ok"){
            this.webService.presentToast(datos.mensaje);
          }else{
            this.webService.presentToast(datos.mensaje);
          }
        }));
    })
  }


  doRefresh(event) {
    console.log('Begin async operation');
    setTimeout(() => {
      console.log('Async operation has ended');
      event.target.complete();
    }, 2000);
  }


}
