import { Component, OnInit } from '@angular/core';

import { AlertController, NavController, Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Storage } from '@ionic/storage';
import { OneSignal } from '@ionic-native/onesignal/ngx';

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
  // public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];

  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private storage:Storage,
    private router:NavController,
    private oneSignal: OneSignal,
    private alertCtrl:AlertController
    
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.statusBar.backgroundColorByHexString('#bb3345');
    this.platform.ready().then(() => {

      this.statusBar.styleDefault(); 
      setTimeout(()=>{
        this.splashScreen.hide();
      },2000)

      if(this.platform.is("cordova")){
        
        this.setupPush();
      }else{
       // this.storage.set('token', "ab6f8bcd-4c1d-473c-8b41-a6860d011f3a");
      }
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

  setupPush() {
    // I recommend to put these into your environment.ts
    this.oneSignal.startInit('9f0eb4af-4549-4be3-aecb-c13d4d60bcb5', '774053501833');
 
    this.oneSignal.inFocusDisplaying(this.oneSignal.OSInFocusDisplayOption.None);
 
    // Notifcation was received in general
    this.oneSignal.handleNotificationReceived().subscribe(data => {

    });
 
    // Notification was really clicked/opened
    this.oneSignal.handleNotificationOpened().subscribe(data => {
      // Just a note that the data is a different place here!
    });
 
    this.oneSignal.endInit();

    this.oneSignal.getIds().then((id) => {
      console.log(id);
      this.storage.set('token', id.userId);
    });
  }
 
  
}
