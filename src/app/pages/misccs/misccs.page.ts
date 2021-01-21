import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { catchError, finalize } from 'rxjs/operators';
import { WsOlympusService } from 'src/app/services/ws-olympus.service';

@Component({
  selector: 'app-misccs',
  templateUrl: './misccs.page.html',
  styleUrls: ['./misccs.page.scss'],
})
export class MisccsPage implements OnInit {

  deads="";
  lives="";

  constructor(private storage:Storage,private webService:WsOlympusService) { }

  ngOnInit() {
    this.storage.get('usuario').then((usuario)=>{
      this.webService.presentLoading().then(()=>{
        this.webService.misccs(usuario.usuario.usuario).pipe(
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
              this.lives=datos.lives;
              this.deads=datos.deads;
            }else{
              this.webService.presentToast(datos.mensaje);
            }
          }));
      })
    })

    

  }

}
