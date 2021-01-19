import { Component, OnInit } from '@angular/core';
import { MenuController, NavController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  constructor(private router:NavController,private menu:MenuController) { 

    this.menu.enable(false,"menuPrincipal");
  }

  ngOnInit() {
  }

  ingresar(){
    this.router.navigateRoot('/cc-gen');
  }

}
