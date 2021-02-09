
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ToastController, LoadingController, AlertController } from '@ionic/angular';
import { catchError, timeout } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class WsOlympusService {

  loading:any;

  constructor(public toastController: ToastController,private http: HttpClient,private loadingController:LoadingController,private alertController:AlertController) { }



  login(usuario:string,clave:string,token:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/ws-olympus/ajax/dead.php?op=login',JSON.stringify(
      {"usuario":usuario,
      "clave":clave,
      "token":token}),{headers:headers});
  }

  creditos(usuario:string,clave:string,token:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/ws-olympus/ajax/dead.php?op=login',JSON.stringify(
      {"usuario":usuario,
      "clave":clave,
      "token":token}),{headers:headers});
  }

  enviarccs(usuario:string,clave:string,ccs:string,id:string,gate:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/ws-olympus/ajax/dead.php?op=guardarccs',JSON.stringify(
      {"usuario":usuario,
      "clave":clave,
      "ccs":ccs,
      "id":id,
      "gate":gate}),{headers:headers}).pipe(
        timeout(150000)
     );
  }

  enviarccsN(ip:string,usuario:string,clave:string,ccs:string,id:string,gate:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/ws-olympus/ajax/dead.php?op=guardarccsN',JSON.stringify(
      {"usuario":usuario,
      "clave":clave,
      "ccs":ccs,
      "id":id,
      "gate":gate,
      "ip":ip}),{headers:headers}).pipe(
        timeout(150000)
     );
  }

  runGate(ip:string,usuario:string,clave:string,ccs:string,id:string,gate:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://'+ip+'/olympus/ws-olympus/ajax/dead.php?op=runGate',JSON.stringify(
      {"usuario":usuario,
      "clave":clave,
      "ccs":ccs,
      "id":id,
      "gate":gate}),{headers:headers}).pipe(
        timeout(150000)
     );
  }

  cancelar(usuario:string,clave:string,identificado:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/ws-olympus/ajax/dead.php?op=cancelar',JSON.stringify(
      {"usuario":usuario,
      "clave":clave}),{headers:headers});
  }

  selectCcs(usuario:string,clave:string,identificado:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/ws-olympus/ajax/dead.php?op=selectCcs',JSON.stringify(
      {"usuario":usuario,
      "clave":clave,
    "id":identificado}),{headers:headers});
  }

  misccs(usuario:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/ws-olympus/ajax/dead.php?op=misccs',JSON.stringify(
      {"usuario":usuario}),{headers:headers});
  }

  

  generador(bin:any){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('http://52.15.34.184/olympus/generador.php',JSON.stringify(
      {bin} ),{headers:headers});
  }

  

  

  async presentToast(mensaje:string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 4000
    });
    toast.present();
  }

  async presentLoading() {
    this.loading = await this.loadingController.create({
        message: 'Cargando...'
    });
  await this.loading.present();
}


}
