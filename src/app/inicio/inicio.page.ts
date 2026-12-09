import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonGrid, IonRow, IonCol, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [RouterLink, IonGrid, IonRow, IonCol, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class InicioPage implements OnInit {
  musica = new Audio('assets/audio/menu.mp3');
  sonando = false;

  toggleMusica() {
    if (this.sonando) {
      this.musica.pause();
      this.sonando = false;
    } else {
      this.musica.loop = true;
      this.musica.volume = 0.3;
      this.musica.play();
      this.sonando = true;
    }
  }
  ngOnInit() { }
}
