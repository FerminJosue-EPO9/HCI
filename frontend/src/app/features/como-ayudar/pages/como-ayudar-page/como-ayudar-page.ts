import { Component } from '@angular/core';
import { DonacionesEconomicas } from '../../components/donaciones-economicas/donaciones-economicas';
import { DonacionesEspecie } from '../../components/donaciones-especie/donaciones-especie';
import { Voluntariado } from '../../components/voluntariado/voluntariado';

/** Formas de ayudar: donaciones económicas y en especie, y voluntariado. */
@Component({
  imports: [DonacionesEconomicas, DonacionesEspecie, Voluntariado],
  selector: 'app-como-ayudar-page',
  styleUrl: './como-ayudar-page.scss',
  templateUrl: './como-ayudar-page.html',
})
export class ComoAyudarPage {}
