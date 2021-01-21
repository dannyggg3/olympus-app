import { Component, OnInit } from '@angular/core';
import { WsOlympusService } from 'src/app/services/ws-olympus.service';
import { finalize, catchError } from 'rxjs/operators';
import { MenuController } from '@ionic/angular';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-cc-gen',
  templateUrl: './cc-gen.page.html',
  styleUrls: ['./cc-gen.page.scss'],
})
export class CcGenPage implements OnInit {

  bin:string="";
  mes:string="Random";
  anio:string="Random";
  ccv:string="rnd";
  cantidad:string="50";
  ccs:string;

  constructor(private webService:WsOlympusService,private menu:MenuController,private storage:Storage) { 

    this.menu.enable(true,"menuPrincipal");
  }

  ngOnInit() {
  }

  generar(){

    if(this.bin!=""){
      this.webService.presentLoading().then(()=>{
        let datos={bin:this.bin+"|"+this.mes+"|"+this.anio+"|"+this.ccv+"|"+this.cantidad};
        this.webService.generador(datos).pipe(
          catchError(async(error)=>{
            await this.webService.loading.dismiss();
            this.webService.presentToast("No existe conexion "+error.error.text);
          }),
          finalize(async () => {
              await this.webService.loading.dismiss();
          }))
          .subscribe((data=>{
            //console.log(data)
            let resul:any=data;
            this.ccs=resul.datos;
            
          }))
      })
    }else{
      this.webService.presentToast("Verifique su bin");
    }

    
  }

  copiar(){
    this.storage.set("ccs",this.ccs).then(()=>{
              this.webService.presentToast("copiado al checker")
    })
  }
}
