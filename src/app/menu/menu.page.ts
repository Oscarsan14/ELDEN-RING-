import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonRouterLink } from '@ionic/angular';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  imports: [IonContent, IonRouterLink, RouterLink],
})
export class MenuPage {
  mundos = [
    {
      nombre: 'Necrolimbo',
      imagen: '../../assets/img/Necrolimbo.png',
      nivel: 1,
      enemigos: 10,
      jefes: 1,
      bloqueado: false
    },
    {
      nombre: 'Liurnia de los Lagos',
      imagen: 'assets/img/Liurnia.png',
      nivel: 2,
      enemigos: 15,
      jefes: 1,
      bloqueado: true
    },
    {
      nombre: 'Caelid',
      imagen: 'assets/img/Caelid.png',
      nivel: 3,
      enemigos: 20,
      jefes: 1,
      bloqueado: true
    },
    {
      nombre: 'Meseta Altus',
      imagen: 'assets/img/Altus.png',
      nivel: 4,
      enemigos: 25,
      jefes: 2,
      bloqueado: true
    },
    {
      nombre: 'Picos de los Gigantes',
      imagen: 'assets/img/Picos.png',
      nivel: 5,
      enemigos: 30,
      jefes: 2,
      bloqueado: true
    },
    {
      nombre: 'Farum Azula',
      imagen: 'assets/img/Farum.png',
      nivel: 6,
      enemigos: 35,
      jefes: 2,
      bloqueado: true
    }
  ];

}