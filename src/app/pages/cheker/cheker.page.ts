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
  gate:any;
  ccs:string="";
  deads:string="";
  lives:string="";
  identificador:string="";
  isdisabled:Boolean=false;
  isdisabled2:Boolean=true;
  numcc:string="";
  numdead:string="";
  numlive:string="";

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
                    this.storage.get("ccs").then((ccs)=>{
                      if(ccs != null){
                        this.ccs=ccs.trim();
                      }
                      this.gates=datos.gates;
                      document.getElementById("creditos").innerHTML=this.usuario.usuario.credits;
                      this.storage.get('identificador').then((id)=>{
                        let datos:any=id;
                        console.log(datos);
                        if( datos === null){
                          
                        }else{
                          this.isdisabled=true;
                          this.isdisabled2=false;
                          this.identificador=id;
                          this.webService.presentToast("Parece tener un identificador corriendo, por favor actualice para recuperar sus ccs o cancele todo para iniciar nuevamente");
  
                        }
                      })
                    })
                    
                  });
              }else{
                this.webService.presentToast(datos.mensaje);
              }
            }));
        });
      })
    })
  }

  enviar(){

    if(this.gate.id >=1 && this.ccs !="" ){
     this.identificador=Math.floor(Math.random() * 598989571).toString();
     this.webService.presentToast("IDENTIFICADOR "+this.identificador);
    this.webService.presentLoading().then(()=>{
      this.webService.enviarccsN(this.usuario.usuario.usuario,this.usuario.usuario.license,this.ccs,this.identificador,this.gate.id.toString()).pipe(
          catchError(async (error)=>{
            await this.webService.loading.dismiss();
            this.webService.presentToast("No existe conexion ");
            //console.log(error);
          }),
          finalize(async () => {
              await this.webService.loading.dismiss();
          }))
        .subscribe((data=>{
          let datos:any=data
          if(datos.estado=="ok"){

            //####

            this.webService.presentLoading().then(()=>{
              this.webService.runGate(this.gate.ip.toString(), this.usuario.usuario.usuario,this.usuario.usuario.license,this.ccs,this.identificador,this.gate.id.toString()).pipe(
                  catchError(async (error)=>{
                    await this.webService.loading.dismiss();
                    this.webService.presentToast("No existe conexion ");
                    //console.log(error);
                  }),
                  finalize(async () => {
                      await this.webService.loading.dismiss();
                  }))
                .subscribe((data=>{
                  let datos2:any=data
                  if (typeof datos2 === "undefined")
                    {
                      this.storage.set("identificador",this.identificador).then(()=>{
                        this.webService.presentToast("NO CERRAR LA PANTALLA PROCESANDO - DESLICE LA PANTALLA PARA IR ACTUALIZANDO")
                        this.isdisabled=true;
                        this.isdisabled2=false;
                      })
                    }
                    else
                    {
                      this.webService.presentToast(datos2.mensaje);
                    }
                }));
            })

            //###

          }else{
            this.webService.presentToast("Error");
          }

        }));
    })

    }else{
      this.webService.presentToast("VERIFIQUE LOS DATOS");
    }
  }

  actualizar(){
    if(this.identificador==""){
      this.webService.presentToast("No posee un identificador cancele el proceso")
    }else{
      this.webService.presentLoading().then(()=>{
        this.webService.selectCcs(this.usuario.usuario.usuario,this.usuario.usuario.license,this.identificador).pipe(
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
              this.ccs=datos.test;
              this.lives=datos.lives;
              this.deads=datos.deads;
              this.numcc=datos.numcc;
              this.numdead=datos.numdead;
              this.numlive=datos.numlive;
              document.getElementById("creditos").innerHTML=datos.credits;
            }else{
              this.webService.presentToast(datos.mensaje);
            }
          }));
      })
    }
  }

  doRefresh(event) {

    if(this.identificador==""){
      this.webService.presentToast("No posee un identificador cancele el proceso")
    }else{
      this.webService.presentLoading().then(()=>{
        this.webService.selectCcs(this.usuario.usuario.usuario,this.usuario.usuario.license,this.identificador).pipe(
            catchError(async (error)=>{
              await this.webService.loading.dismiss();
              this.webService.presentToast("No existe conexion "+error.error.text);
              event.target.complete();
              //console.log(error);
            }),
            finalize(async () => {
                await this.webService.loading.dismiss();
                event.target.complete();
            }))
          .subscribe((data=>{
            let datos:any=data
            //console.log(datos);
            if(datos.estado=="ok"){
              this.ccs=datos.test;
              this.lives=datos.lives;
              this.deads=datos.deads;
              this.numcc=datos.numcc;
              this.numdead=datos.numdead;
              this.numlive=datos.numlive;
              document.getElementById("creditos").innerHTML=datos.credits;
            }else{
              this.webService.presentToast(datos.mensaje);
              event.target.complete();
            }
          }));
      })
    }
    
    

  
  }

  cancelar(){
    this.webService.presentLoading().then(()=>{
      this.webService.cancelar(this.usuario.usuario.usuario,this.usuario.usuario.license,this.identificador).pipe(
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

            this.storage.set("ccs","").then(()=>{
              this.storage.remove("identificador").then(()=>{
                this.webService.presentToast(datos.mensaje);
                this.isdisabled=false;
                this.isdisabled2=true;
              }) 
            })
          }else{
            this.webService.presentToast(datos.mensaje);
          }
        }));
    })
  }


}
