import { Component, OnInit } from '@angular/core';

import { NavController, Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit {
  public selectedIndex = 0;
  public appPages = [
    {
      title: 'CC-GEN',
      url: '/cc-gen/',
      icon: 'card'
    },
    {
      title: 'CHEKER',
      url: '/cheker/',
      icon: 'code'
    },
    {
      title: 'VIP',
      url: '/vip/',
      icon: 'star-half'
    },{
      title: 'MIS CC',
      url: '/misccs/',
      icon: 'person'
    }
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];

  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private storage:Storage,
    private router:NavController
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.statusBar.backgroundColorByHexString('#d06777');
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      setTimeout(()=>{
        this.splashScreen.hide();
      },2000)
      
    });
  }

  ngOnInit() {
    const path = window.location.pathname.split('folder/')[1];
    if (path !== undefined) {
      this.selectedIndex = this.appPages.findIndex(page => page.title.toLowerCase() === path.toLowerCase());
    }
  }

  salir(){
    this.storage.clear().then(()=>{
      this.router.navigateRoot('/login');
    })
  }
}
