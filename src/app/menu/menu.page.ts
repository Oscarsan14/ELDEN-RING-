import { HttpClient } from '@angular/common/http';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { IonContent, IonRouterLink } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  imports: [IonContent, IonRouterLink, RouterLink],
})
export class MenuPage {

  titulo = '';
  fondo = '';
  descripcion = '';
  mundos: any[] = [];
  modo = '';

  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  ngOnInit(): void {
    const modo = this.route.snapshot.paramMap.get('modo');
    this.modo = modo ?? 'historia';

    this.http.get<any>(`/assets/data/${modo}.json`).subscribe(datos => {
      console.log(datos);

      this.titulo = datos.titulo;
      this.fondo = datos.fondo;
      this.descripcion = datos.descripcion;
      this.mundos = datos.mundos;

      this.cdr.detectChanges();
    });
  }
}