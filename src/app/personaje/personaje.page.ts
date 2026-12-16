import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-personaje',
  templateUrl: './personaje.page.html',
  styleUrls: ['./personaje.page.scss'],
  imports: [IonContent, CommonModule],
})
export class PersonajePage implements OnInit {

  titulo = '';
  fondo = '';
  personajes: any[] = [];
  seleccionado: any = null;

  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  ngOnInit(): void {

    // Obtenemos el modo de juego
    const modo = this.route.snapshot.paramMap.get('modo')
      ?? this.route.snapshot.queryParamMap.get('modo')
      ?? 'historia';

    // Cargamos los personajes del modo correspondiente
    this.http.get<any>('/assets/data/personajes.json')
      .subscribe(datos => {

        const juego = modo === 'dlc' ? datos.dlc : datos.historia;

        this.titulo = juego.titulo;
        this.fondo = juego.fondo;
        this.personajes = juego.personajes;

        this.cdr.detectChanges();
      });
  }

  seleccionarPersonaje(personaje: any) {
    this.seleccionado = personaje;
  }
}